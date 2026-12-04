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
  let speed = 0.24 + hash11(id + 2.0) * 0.18;
  let phase = seed * 6.283185 + globals.time * speed;
  let radialOffset = centeredRandom(id, 3.0);
  let axialOffset = centeredRandom(id, 7.0);
  let tiltOffset = centeredRandom(id, 11.0);
  let rotationOffset = centeredRandom(id, 15.0);
  let radius = 0.78 + radialOffset * 0.18 * CLOUD_WIDTH * globals.spread;
  let axial = axialOffset * 0.22 * CLOUD_WIDTH * globals.spread;
  let angle = phase + centeredRandom(id, 17.0) * 0.04;
  let tilt = globals.tilt + tiltOffset * 0.18;
  let cylinder = vec3f(
    cos(angle) * radius,
    sin(angle) * radius,
    axial
  );
  let tilted = vec3f(
    cylinder.x,
    cylinder.y * cos(tilt) + cylinder.z * sin(tilt),
    -cylinder.y * sin(tilt) + cylinder.z * cos(tilt)
  );

  let rotation = -0.22 + rotationOffset * 0.15;
  let rotated = vec2f(
    tilted.x * cos(rotation) - tilted.y * sin(rotation),
    tilted.x * sin(rotation) + tilted.y * cos(rotation)
  );
  let near = clamp(0.5 + tilted.z * 0.68, 0.0, 1.0);
  let perspective = 1.0 / (1.0 - tilted.z * 0.45);
  let aspect = globals.resolution.x / globals.resolution.y;
  let center = vec2f(-0.22, 0.04);
  let particleCenter =
    vec2f(rotated.x / aspect, rotated.y) * perspective + center;

  let depthScale = mix(0.8, 2.2, near);
  let viewportScale = clamp(
    min(globals.resolution.x, globals.resolution.y) / 660.0,
    0.85,
    2.6
  );
  let size =
    (0.85 + hash11(id + 5.0) * 1.05) *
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
    phase / 6.283185 + seed * 0.1 + globals.time * 0.015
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
