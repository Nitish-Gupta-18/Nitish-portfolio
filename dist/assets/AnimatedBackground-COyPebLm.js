import{j as e,r as g}from"./index-CY4JIBIt.js";import{C,P as F,u as w,V as S,a as U,D as W,A as P}from"./Preload-C3YV-9IF.js";import{u as z}from"./Hero-Di9GAaXz.js";import"./MagneticButton-26ka4x__.js";const h=150,D=76,E=`
  varying vec2 vUv;

  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`,R=`
  precision highp float;

  uniform float uTime;
  uniform vec2 uPointer;
  varying vec2 vUv;

  float glow(vec2 point, vec2 center, float size) {
    float distanceToCenter = distance(point, center);
    return exp(-distanceToCenter * distanceToCenter / size);
  }

  void main() {
    vec2 uv = vUv;
    vec2 drift = uPointer * 0.035;
    float slowWave = sin(uTime * 0.11) * 0.025;

    vec3 base = vec3(0.006, 0.016, 0.055);
    vec3 cyan = vec3(0.0, 0.83, 1.0);
    vec3 purple = vec3(0.48, 0.22, 0.93);
    vec3 navy = vec3(0.02, 0.06, 0.18);

    float g1 = glow(uv + drift, vec2(0.78 + slowWave, 0.76), 0.11);
    float g2 = glow(uv - drift, vec2(0.2, 0.18 - slowWave), 0.13);
    float g3 = glow(uv + vec2(drift.y, drift.x), vec2(0.66, 0.42), 0.16);

    vec3 color = base;
    color += cyan * g1 * 0.18;
    color += purple * g2 * 0.16;
    color += navy * g3 * 0.28;
    color += vec3(0.02, 0.08, 0.11) * smoothstep(0.0, 1.0, uv.y) * 0.22;

    gl_FragColor = vec4(color, 1.0);
  }
`;function k({reducedMotion:n}){const o=g.useRef(null);return w(({clock:f,pointer:v})=>{o.current&&(o.current.uniforms.uTime.value=n?0:f.elapsedTime,o.current.uniforms.uPointer.value.lerp(v,n?0:.035))}),e.jsxs("mesh",{children:[e.jsx("planeGeometry",{args:[2,2]}),e.jsx("shaderMaterial",{ref:o,vertexShader:E,fragmentShader:R,depthWrite:!1,depthTest:!1,uniforms:{uTime:{value:0},uPointer:{value:new S}}})]})}function V({reducedMotion:n}){const o=g.useRef(null),f=g.useRef(null),{particles:v,velocities:b,linePairs:M,linePositions:A}=g.useMemo(()=>{const s=Array.from({length:h},(t,c)=>{const r=c/h;return{base:new U((Math.random()-.5)*11,(Math.random()-.5)*6.2,(Math.random()-.5)*3.5),phase:Math.random()*Math.PI*2,lane:r}}),a=s.map(()=>({x:.08+Math.random()*.12,y:.05+Math.random()*.1})),i=Array.from({length:D},(t,c)=>{const r=c*7%h,y=(r+9+c%17)%h;return[r,y]});return{particles:s,velocities:a,linePairs:i,linePositions:new Float32Array(i.length*6)}},[]),T=g.useMemo(()=>{const s=new Float32Array(h*3);return v.forEach((a,i)=>{s[i*3]=a.base.x,s[i*3+1]=a.base.y,s[i*3+2]=a.base.z}),s},[v]);return w(({clock:s,pointer:a})=>{var y,j;const i=n?0:s.elapsedTime,t=(y=o.current)==null?void 0:y.geometry.attributes.position.array,c=(j=f.current)==null?void 0:j.geometry,r=c==null?void 0:c.attributes.position.array;!t||!r||(v.forEach((l,d)=>{const m=d*3,u=Math.sin(i*b[d].x+l.phase)*.16,p=Math.cos(i*b[d].y+l.phase)*.1;t[m]=l.base.x+u+a.x*(.35+l.lane*.3),t[m+1]=l.base.y+p+a.y*(.18+l.lane*.18),t[m+2]=l.base.z}),M.forEach(([l,d],m)=>{const u=m*6,p=l*3,x=d*3;r[u]=t[p],r[u+1]=t[p+1],r[u+2]=t[p+2],r[u+3]=t[x],r[u+4]=t[x+1],r[u+5]=t[x+2]}),o.current.geometry.attributes.position.needsUpdate=!0,c.attributes.position.needsUpdate=!0,o.current.rotation.y=a.x*.045,o.current.rotation.x=-a.y*.035,f.current.rotation.copy(o.current.rotation))}),e.jsxs("group",{position:[0,0,-.4],children:[e.jsxs("lineSegments",{ref:f,children:[e.jsx("bufferGeometry",{children:e.jsx("bufferAttribute",{attach:"attributes-position",args:[A,3],usage:W})}),e.jsx("lineBasicMaterial",{color:"#38bdf8",transparent:!0,opacity:.11,blending:P,depthWrite:!1})]}),e.jsxs("points",{ref:o,children:[e.jsx("bufferGeometry",{children:e.jsx("bufferAttribute",{attach:"attributes-position",args:[T,3]})}),e.jsx("pointsMaterial",{color:"#dff9ff",size:.032,transparent:!0,opacity:.64,blending:P,depthWrite:!1})]})]})}function _({reducedMotion:n}){return e.jsxs(e.Fragment,{children:[e.jsx(k,{reducedMotion:n}),e.jsx(V,{reducedMotion:n}),e.jsx(F,{all:!0})]})}function N(){const n=z();return e.jsx("div",{className:"hero-background-3d","aria-hidden":"true",children:e.jsx(C,{camera:{position:[0,0,6],fov:48},dpr:[1,1.5],gl:{alpha:!1,antialias:!1,powerPreference:"high-performance"},children:e.jsx(_,{reducedMotion:n})})})}export{N as default};
