import{r as l,j as e,h as j}from"./index-CY4JIBIt.js";import{C as y,P as N,u as m,A as v,b as p,M as h}from"./Preload-C3YV-9IF.js";import{u as b}from"./Hero-Di9GAaXz.js";import"./MagneticButton-26ka4x__.js";const S=`
  varying vec2 vUv;
  varying vec3 vNormal;

  void main() {
    vUv = uv;
    vNormal = normalize(normalMatrix * normal);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,C=`
  precision highp float;

  uniform float uTime;
  uniform float uIntensity;
  uniform vec3 uColorA;
  uniform vec3 uColorB;
  varying vec2 vUv;
  varying vec3 vNormal;

  void main() {
    float rim = pow(1.0 - abs(dot(vNormal, vec3(0.0, 0.0, 1.0))), 1.7);
    float pulse = 0.72 + 0.28 * sin(uTime * 1.35 + vUv.x * 6.283);
    vec3 color = mix(uColorA, uColorB, smoothstep(0.08, 0.92, vUv.x));
    float alpha = clamp((0.22 + rim * 0.72) * pulse * uIntensity, 0.0, 1.0);
    gl_FragColor = vec4(color, alpha);
  }
`;function M({scale:s=1,rotation:r=[0,0,0],speed:o=1,hover:t,reducedMotion:a}){const i=l.useRef(null),n=l.useRef(null);return m(({clock:f})=>{const c=a?0:f.elapsedTime,u=t?1.55:1;i.current&&(i.current.rotation.x=r[0]+c*.045*o*u,i.current.rotation.y=r[1]+c*.065*o*u,i.current.rotation.z=r[2]+c*.085*o*u),n.current&&(n.current.uniforms.uTime.value=c,n.current.uniforms.uIntensity.value=h.lerp(n.current.uniforms.uIntensity.value,t?1.28:.92,.07))}),e.jsxs("mesh",{ref:i,scale:s,children:[e.jsx("torusGeometry",{args:[1.72,.013,16,192]}),e.jsx("shaderMaterial",{ref:n,vertexShader:S,fragmentShader:C,transparent:!0,depthWrite:!1,blending:v,uniforms:{uTime:{value:0},uIntensity:{value:.92},uColorA:{value:new p("#22d3ee")},uColorB:{value:new p("#a855f7")}}})]})}function d({radius:s,offset:r,color:o,speed:t,hover:a,reducedMotion:i}){const n=l.useRef(null),f=l.useRef(null);return m(({clock:c})=>{const u=i?0:c.elapsedTime,x=a?1.45:1;if(n.current&&(n.current.rotation.z=r+u*t*x),f.current){const g=a?1.16:1+Math.sin(u*1.7+r)*.06;f.current.scale.setScalar(g)}}),e.jsx("group",{ref:n,children:e.jsxs("mesh",{ref:f,position:[s,0,.12],children:[e.jsx("sphereGeometry",{args:[.045,18,18]}),e.jsx("meshBasicMaterial",{color:o,transparent:!0,opacity:.92})]})})}function P({hover:s,reducedMotion:r}){const o=l.useRef(null),t=l.useMemo(()=>[{scale:1,rotation:[.12,.16,0],speed:.76},{scale:.84,rotation:[.85,-.4,.18],speed:-.58},{scale:1.15,rotation:[-.52,.74,-.22],speed:.42},{scale:.62,rotation:[1.18,.3,.66],speed:.9}],[]);return m(({clock:a})=>{const i=r?0:a.elapsedTime;o.current&&(o.current.rotation.z=i*(s?.075:.035),o.current.scale.setScalar(h.lerp(o.current.scale.x,s?1.035:1,.06)))}),e.jsxs("group",{ref:o,children:[e.jsxs("mesh",{scale:1.03,children:[e.jsx("torusGeometry",{args:[1.72,.023,18,220]}),e.jsx("meshBasicMaterial",{color:"#67e8f9",transparent:!0,opacity:s?.48:.32,blending:v,depthWrite:!1})]}),t.map(a=>e.jsx(M,{hover:s,reducedMotion:r,...a},`${a.scale}-${a.speed}`)),e.jsx(d,{radius:1.72,offset:.2,color:"#67e8f9",speed:.34,hover:s,reducedMotion:r}),e.jsx(d,{radius:1.44,offset:2.3,color:"#a78bfa",speed:-.29,hover:s,reducedMotion:r}),e.jsx(d,{radius:1.92,offset:4.1,color:"#2dd4bf",speed:.22,hover:s,reducedMotion:r})]})}function k({imageSrc:s,imageAlt:r}){const[o,t]=l.useState(!1),a=b();return e.jsxs(j.div,{className:"profile-orbit profile-orbit-3d",onHoverStart:()=>t(!0),onHoverEnd:()=>t(!1),whileHover:{scale:1.025},transition:{type:"spring",stiffness:180,damping:22},children:[e.jsx("div",{className:"profile-orb-canvas","aria-hidden":"true",children:e.jsxs(y,{camera:{position:[0,0,4.7],fov:45},dpr:[1,1.6],gl:{alpha:!0,antialias:!0,powerPreference:"high-performance"},children:[e.jsx(P,{hover:o,reducedMotion:a}),e.jsx(N,{all:!0})]})}),e.jsx("div",{className:"profile-dock profile-dock-top",children:"Python"}),e.jsx("div",{className:"profile-dock profile-dock-right",children:"AI/ML"}),e.jsx("div",{className:"profile-dock profile-dock-left",children:"DSA"}),e.jsxs("div",{className:"profile-photo-shell",children:[e.jsx("img",{src:s,alt:r,className:"profile-photo",fetchPriority:"high",decoding:"async"}),e.jsx("div",{className:"profile-photo-shade","aria-hidden":"true"}),e.jsx("div",{className:"profile-scan","aria-hidden":"true"})]})]})}export{k as default};
