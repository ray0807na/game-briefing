import{Fi as e}from"./index-DFsTr7bA.js";import"./logDepthFragment-9lCzD5s-.js";import"./fogFragment-BINpqCl-.js";var t=`gaussianSplattingFragmentDeclaration`,n=`fn gaussianColor(inColor: vec4f,inPosition: vec2f)->vec4f
{var A : f32=-dot(inPosition,inPosition);if (A>-4.0)
{var B: f32=min(1.0,exp(A)*inColor.a);
#include<logDepthFragment>
var color: vec4f=vec4f(inColor.rgb,B);
#ifdef FOG
#include<fogFragment>
#endif
return color;} else {return vec4f(0.0);}}
`;e.IncludesShadersStoreWGSL[t]||(e.IncludesShadersStoreWGSL[t]=n);var r={name:t,shader:n};export{r as t};