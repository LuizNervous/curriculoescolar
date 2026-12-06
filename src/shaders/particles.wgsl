struct Globals {
  time: f32,
  intensity: f32,
  resolution: vec2f,
  tilt: f32,
  spread: f32,
}

@group(0) @binding(0) var<uniform> globals: Globals;

override PARTICLE_SIZE: f32 = 1.0;
override CLOUD_WIDTH: f32 = 1.0;
override OPACITY: f32 = 1.0;
override SEED_OFFSET: f32 = 0.0;

fn sitePalette(t: f32) -> vec3f {
  let u = fract(t);
  let cobalt = vec3f(0.0, 0.278, 1.0);
  let deepBlue = vec3f(0.02, 0.14, 0.62);
  let azure = vec3f(0.16, 0.56, 1.0);
  let lime = vec3f(0.52, 0.88, 0.02);
  let brightLime = vec3f(0.75, 0.99, 0.14);

  if (u < 0.34) {
    return mix(cobalt, deepBlue, smoothstep(0.0, 0.34, u));
  } else if (u < 0.62) {
    return mix(deepBlue, azure, smoothstep(0.34, 0.62, u));
  } else if (u < 0.78) {
    return mix(azure, lime, smoothstep(0.62, 0.78, u));
  } else if (u < 0.88) {
    return mix(lime, brightLime, smoothstep(0.78, 0.88, u));
  } else {
    return mix(brightLime, cobalt, smoothstep(0.88, 1.0, u));
  }
}

fn hash11(value: f32) -> f32 {
  return fract(sin(value * 12.9898) * 43758.5453);
}

fn centeredRandom(id: f32, offset: f32) -> f32 {
  return (
    hash11(id + offset) +
    hash11(id + offset + 19.19) +
    hash11(id + offset + 41.73) -
    1.5
  ) / 1.5;
}

struct VertexOut {
  @builtin(position) position: vec4f,
  @location(0) local: vec2f,
  @location(1) colour: vec3f,
  @location(2) alpha: f32,
}

@vertex
fn vs_main(
  @builtin(vertex_index) vertexIndex: u32,
  @builtin(instance_index) instanceIndex: u32
) -> VertexOut {
  let corners = array<vec2f, 6>(
    vec2f(-1.0, -1.0),
    vec2f(1.0, -1.0),
    vec2f(-1.0, 1.0),
    vec2f(-1.0, 1.0),
    vec2f(1.0, -1.0),
    vec2f(1.0, 1.0)
  );

  let id = f32(instanceIndex) + SEED_OFFSET;
  let seed = hash11(id + 1.0);
  let cloudPick = hash11(id + 23.7);
  let speed = 0.24 + hash11(id + 2.0) * 0.16;
  let radialOffset = centeredRandom(id, 3.0);
  let axialOffset = centeredRandom(id, 7.0);
  let tiltOffset = centeredRandom(id, 11.0);
  let rotationOffset = centeredRandom(id, 15.0);
  let spreadAmt = CLOUD_WIDTH * globals.spread;

  // Two counter-flowing streams along the SAME 3D Lemniscate of Bernoulli (2 clean loops = ∞)
  let isSecond = cloudPick >= 0.5;
  let dir = select(1.0, -1.0, isSecond);
  let phase = seed * 6.283185 + globals.time * speed * dir;
  let angle = phase + centeredRandom(id, 17.0) * 0.03;

  let s = sin(angle);
  let c = cos(angle);
  let denom = 1.0 + s * s;

  // Classic infinity (∞) proportions with crisp open loops and sharp X-crossing
  let baseX = 1.18 * c / denom;
  let baseY = 1.62 * s * c / denom;
  let baseZ = 0.22 * s;

  // Tight tube scatter around the lemniscate curve so the ∞ silhouette stays razor-clear
  let tubeAngle = hash11(id + 31.1) * 6.283185;
  let tubeR = (0.045 + abs(radialOffset) * 0.085) * spreadAmt;
  let offsetX = cos(tubeAngle) * tubeR;
  let offsetY = sin(tubeAngle) * tubeR;
  let offsetZ = axialOffset * 0.09 * spreadAmt;

  let p3 = vec3f(baseX + offsetX, baseY + offsetY, baseZ + offsetZ);
  let colorPhase = select(
    fract(phase / 6.283185) * 0.72,
    0.28 + fract(phase / 6.283185) * 0.68,
    isSecond
  );

  // Gentle 3D tilt so the ∞ always faces the viewer clearly while still reacting to cursor Y
  let tilt = (globals.tilt - 0.88) * 0.52 + 0.22 + tiltOffset * 0.07;
  let tilted = vec3f(
    p3.x,
    p3.y * cos(tilt) + p3.z * sin(tilt),
    -p3.y * sin(tilt) + p3.z * cos(tilt)
  );

  let rotation = -0.06 + rotationOffset * 0.04;
  let rotated = vec2f(
    tilted.x * cos(rotation) - tilted.y * sin(rotation),
    tilted.x * sin(rotation) + tilted.y * cos(rotation)
  );
  let near = clamp(0.5 + tilted.z * 0.72, 0.0, 1.0);
  let perspective = 1.0 / (1.0 - tilted.z * 0.36);
  let aspect = globals.resolution.x / globals.resolution.y;
  let center = vec2f(-0.14, 0.04);
  let particleCenter =
    vec2f(rotated.x / aspect, rotated.y) * perspective + center;

  let depthScale = mix(0.8, 2.1, near);
  let viewportScale = clamp(
    min(globals.resolution.x, globals.resolution.y) / 660.0,
    0.85,
    2.5
  );
  let size =
    (0.82 + hash11(id + 5.0) * 0.98) *
    PARTICLE_SIZE *
    depthScale *
    viewportScale;
  let corner = corners[vertexIndex];
  let pixelSize = vec2f(
    2.0 / globals.resolution.x,
    2.0 / globals.resolution.y
  );

  var out: VertexOut;
  out.position = vec4f(
    particleCenter + corner * pixelSize * size,
    0.0,
    1.0
  );
  out.local = corner;
  out.colour = sitePalette(
    colorPhase + seed * 0.06 + globals.time * 0.015
  );
  out.alpha = OPACITY * mix(0.38, 0.96, near) * globals.intensity;
  return out;
}

@fragment
fn fs_main(
  @location(0) local: vec2f,
  @location(1) colour: vec3f,
  @location(2) alpha: f32
) -> @location(0) vec4f {
  let distance = length(local);
  if (distance > 1.0) {
    discard;
  }

  let point = 1.0 - smoothstep(0.30, 1.0, distance);
  let a = point * alpha;
  return vec4f(colour * a, a);
}
