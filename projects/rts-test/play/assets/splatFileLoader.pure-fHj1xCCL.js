import{$ as e,An as t,Ar as n,Cn as r,Ct as i,Dt as a,Er as o,Fi as s,Hn as c,Ii as l,Ir as u,Lr as d,Mr as f,Nr as p,Ot as m,Pr as h,Pt as g,R as _,Rn as v,Rr as y,St as b,Tr as x,Vi as S,ar as C,bn as w,br as T,fr as E,j as D,jr as O,kn as k,kr as A,mt as j,pt as M,qn as N,wn as ee}from"./index-DW2_iYmf.js";import{a as te,c as P,d as ne,f as F,i as re,l as I,n as ie,o as ae,p as oe,r as se,s as L,t as R,u as z}from"./gaussianSplattingMesh.pure-lkyQNrub.js";import{n as B,t as ce}from"./shaderMaterial.pure-BIZcOtop.js";import{n as le,t as ue}from"./gaussianSplatting-4qu9AFbl.js";import"./tools-DUhDELeH.js";import{t as de}from"./linesMesh.pure-CxV-VqsG.js";import{t as fe}from"./multiRenderTarget.pure-C6wm8jpM.js";import{n as pe,r as me,t as he}from"./gaussianSplatting-DyvVV9-u.js";import{t as ge}from"./sceneUboDeclaration-D6pzEJM7.js";import{t as _e}from"./meshUboDeclaration-CMrYBhEX.js";import{t as ve}from"./logDepthFragment-Cv6WTwvw.js";import{t as ye}from"./fogFragment-iHyKIJpv.js";import{t as be}from"./gaussianSplattingFragmentDeclaration-DkptNKEr.js";import{t as xe}from"./sceneUboDeclaration-q6wRWbxJ.js";import{t as Se}from"./meshUboDeclaration-BTl8V_yP.js";import{n as Ce}from"./assetContainer-C8DmirP3.js";import{i as we,n as Te,r as Ee,t as De}from"./spz-CfvDx7XJ.js";var Oe=`gaussianPointSplattingBlitPixelShader`,ke=`uniform resolution: vec2f;uniform projZ: vec4f;uniform inverseProjection: mat4x4f;uniform useInverseProjection: f32;uniform logarithmicDepthConstant: f32;varying vScreenUv: vec2f;var<storage,read> accumBuffer : array<vec4f>;var<storage,read> accumDepth : array<f32>;
#define CUSTOM_FRAGMENT_DEFINITIONS
@fragment
fn main(input: FragmentInputs)->FragmentOutputs {
#define CUSTOM_FRAGMENT_MAIN_BEGIN
let res=uniforms.resolution;let uv=clamp(fragmentInputs.vScreenUv,vec2f(0.0,0.0),vec2f(0.99999,0.99999));let pixel=vec2u(uv*res);let idx=pixel.y*u32(res.x)+pixel.x;let accumulated=accumBuffer[idx];if (accumulated.w<0.0015) {discard;}
fragmentOutputs.color=vec4f(accumulated.rgb,accumulated.w);var depth=accumDepth[idx];if (uniforms.logarithmicDepthConstant>0.0) {var clipW : f32;if (uniforms.useInverseProjection>0.5) {let ndcXY=(vec2f(pixel)+0.5)/res*2.0-1.0;let unprojected=uniforms.inverseProjection*vec4f(ndcXY,depth,1.0);clipW=1.0/unprojected.w;} else {let vz=(depth*uniforms.projZ.w-uniforms.projZ.z)/(uniforms.projZ.x-depth*uniforms.projZ.y);clipW=uniforms.projZ.y*vz+uniforms.projZ.w;}
depth=log2(max(0.000001,1.0+clipW))*uniforms.logarithmicDepthConstant*0.5;}
fragmentOutputs.fragDepth=depth;
#define CUSTOM_FRAGMENT_MAIN_END
}
`;s.ShadersStoreWGSL[Oe]||(s.ShadersStoreWGSL[Oe]=ke);var Ae={name:Oe,shader:ke},je=`gaussianPointSplattingBlitVertexShader`,Me=`attribute position: vec3f;varying vScreenUv: vec2f;
#define CUSTOM_VERTEX_DEFINITIONS
@vertex
fn main(input : VertexInputs)->FragmentInputs {
#define CUSTOM_VERTEX_MAIN_BEGIN
vertexOutputs.position=vec4f(vertexInputs.position.xy,0.0,1.0);vertexOutputs.vScreenUv=vertexInputs.position.xy*0.5+vec2f(0.5,0.5);
#define CUSTOM_VERTEX_MAIN_END
}
`;s.ShadersStoreWGSL[je]||(s.ShadersStoreWGSL[je]=Me);var Ne={name:je,shader:Me},Pe=`gaussianPointSplattingDepthBlitPixelShader`,Fe=`uniform resolution: vec2f;uniform depthValues: vec2f;uniform projZ: vec4f;uniform inverseProjection: mat4x4f;uniform useInverseProjection: f32;uniform reverseDepth: f32;varying vScreenUv: vec2f;var<storage,read> accumBuffer : array<vec4f>;var<storage,read> accumDepth : array<f32>;
#define CUSTOM_FRAGMENT_DEFINITIONS
@fragment
fn main(input: FragmentInputs)->FragmentOutputs {
#define CUSTOM_FRAGMENT_MAIN_BEGIN
let res=uniforms.resolution;let uv=clamp(fragmentInputs.vScreenUv,vec2f(0.0,0.0),vec2f(0.99999,0.99999));let pixel=vec2u(uv*res);let idx=pixel.y*u32(res.x)+pixel.x;if (accumBuffer[idx].w<0.0015) {discard;}
let ndc=accumDepth[idx];var clipZ : f32;if (uniforms.useInverseProjection>0.5) {let ndcXY=(vec2f(pixel)+0.5)/res*2.0-1.0;let unprojected=uniforms.inverseProjection*vec4f(ndcXY,ndc,1.0);clipZ=ndc/unprojected.w;} else {let denom=uniforms.projZ.x-ndc*uniforms.projZ.y;let vz=(ndc*uniforms.projZ.w-uniforms.projZ.z)/denom;clipZ=uniforms.projZ.x*vz+uniforms.projZ.z;}
let signedClipZ=select(clipZ,-clipZ,uniforms.reverseDepth>0.5);let metric=(signedClipZ+uniforms.depthValues.x)/uniforms.depthValues.y;fragmentOutputs.color=vec4f(metric,0.0,0.0,1.0);fragmentOutputs.fragDepth=ndc;
#define CUSTOM_FRAGMENT_MAIN_END
}
`;s.ShadersStoreWGSL[Pe]||(s.ShadersStoreWGSL[Pe]=Fe);var Ie={name:Pe,shader:Fe},Le=`gpsHiZBuildComputeShader`,Re=`struct GpsHiZParams {src : vec4u,
dst : vec4u,};@group(0) @binding(0) var<storage,read_write> hiZ : array<f32>;@group(0) @binding(1) var<uniform> params : GpsHiZParams;@compute @workgroup_size(8,8,1)
fn main(@builtin(global_invocation_id) gid : vec3u) {let dstW=params.dst.y;let dstH=params.dst.z;if (gid.x>=dstW || gid.y>=dstH) {return;}
let srcW=params.src.y;let srcH=params.src.z;let sx=gid.x*2u;let sy=gid.y*2u;let sxEnd=select(min(sx+1u,srcW-1u),srcW-1u,gid.x==dstW-1u);let syEnd=select(min(sy+1u,srcH-1u),srcH-1u,gid.y==dstH-1u);let base=params.src.x;var m=0.0;for (var y=sy; y<=syEnd; y=y+1u) {let row=base+y*srcW;for (var x=sx; x<=sxEnd; x=x+1u) {m=max(m,hiZ[row+x]);}}
hiZ[params.dst.x+gid.y*dstW+gid.x]=m;}
`;s.ShadersStoreWGSL[Le]||(s.ShadersStoreWGSL[Le]=Re);var ze={name:Le,shader:Re},Be=`gaussianPointSplatting`,Ve=`const GPS_DEPTH_CLEAR : u32=0xFFFFFFFFu;const GPS_DEPTH_MAX_CODE : u32=65534u;const GPS_TWO_PI : f32=6.2831853071795864;const GPS_U32_TO_UNIT : f32=2.3283064365386963e-10; 
const GPS_PARTITION_BUCKETS : u32=65536u;struct GpsUniforms {view : mat4x4f,
viewProjection : mat4x4f,
resNearFar : vec4f,
params0 : vec4f, 
focal : vec4f, 
camPosDeg : vec4f, 
depthNorm : vec4f, 
hiZInfo : vec4f, 
misc : vec4f, 
pixelMap : vec4f, 
projection : mat4x4f,
inverseProjection : mat4x4f,
projectedDepth : vec4f,};fn gpsProjectedDepth(inverseProjection : mat4x4f,ndcXY : vec2f,viewZ : f32)->vec2f {let origin=inverseProjection*vec4f(ndcXY,0.0,1.0);let direction=inverseProjection[2];let depth=(viewZ*origin.w-origin.z)/(direction.z-viewZ*direction.w);return vec2f(depth,1.0/(origin.w+depth*direction.w));}
fn gpsCov2D(covA : vec3f,covB : vec3f,modelView : mat4x4f,projection : mat4x4f,clip : vec4f,pixelScale : vec2f)->mat3x3f {let rowW=vec3f(projection[0].w,projection[1].w,projection[2].w);let rowX=vec3f(projection[0].x,projection[1].x,projection[2].x);let rowY=vec3f(projection[0].y,projection[1].y,projection[2].y);let jx=(rowX-clip.x/clip.w*rowW)*(0.5*pixelScale.x/clip.w);let jy=(rowY-clip.y/clip.w*rowW)*(0.5*pixelScale.y/clip.w);let J=mat3x3f(jx,jy,vec3f(0.0));let T=transpose(mat3x3f(modelView[0].xyz,modelView[1].xyz,modelView[2].xyz))*J;let covariance=mat3x3f(covA.x,covA.y,covA.z,covA.y,covB.x,covB.y,covA.z,covB.y,covB.z);return transpose(T)*covariance*T;}
struct GpsPart {world : mat4x4f,
vis : vec4f, 
dbg0 : vec4f, 
dbg1 : vec4f, 
dbg2 : vec4f, 
dbg3 : vec4f, 
dbg4 : vec4f, };fn gpsInverseMat3(inMatrix : mat3x3f)->mat3x3f {let a00=inMatrix[0][0]; let a01=inMatrix[0][1]; let a02=inMatrix[0][2];let a10=inMatrix[1][0]; let a11=inMatrix[1][1]; let a12=inMatrix[1][2];let a20=inMatrix[2][0]; let a21=inMatrix[2][1]; let a22=inMatrix[2][2];let b01=a22*a11-a12*a21;let b11=-a22*a10+a12*a20;let b21=a21*a10-a11*a20;let det=a00*b01+a01*b11+a02*b21;return mat3x3f(b01/det,(-a22*a01+a02*a21)/det,(a12*a01-a02*a11)/det,
b11/det,(a22*a00-a02*a20)/det,(-a12*a00+a02*a10)/det,
b21/det,(-a21*a00+a01*a20)/det,(a11*a00-a01*a10)/det);}
struct GpsScreen {pmConicXY : vec4f,
conicZChol : vec4f,
colorOp : vec4f, 
depth : vec4u, };const GPS_FLAG_SATURATE : u32=1u; 
const GPS_FLAG_SCREEN_RECT : u32=2u;const GPS_MAX_ALPHA : f32=0.999;fn gpsPointIntensity(alpha : f32)->f32 {return -log(1.0-min(alpha,GPS_MAX_ALPHA));}
fn gpsGetPixelMean(s : GpsScreen)->vec2f { return s.pmConicXY.xy; }
fn gpsGetConic(s : GpsScreen)->vec3f { return vec3f(s.pmConicXY.z,s.pmConicXY.w,s.conicZChol.x); }
fn gpsGetChol(s : GpsScreen)->vec3f { return s.conicZChol.yzw; }
fn gpsPackRGB565(c : vec3f)->u32 {let r=u32(clamp(c.r,0.0,1.0)*31.0+0.5);let g=u32(clamp(c.g,0.0,1.0)*63.0+0.5);let b=u32(clamp(c.b,0.0,1.0)*31.0+0.5);return (r<<11u) | (g<<5u) | b;}
fn gpsUnpackRGB565(v : u32)->vec3f {return vec3f(
f32((v>>11u) & 31u)/31.0,
f32((v>>5u) & 63u)/63.0,
f32(v & 31u)/31.0
);}
fn gpsPackKey(depthKey : u32,colorKey : u32)->u32 {return (depthKey<<16u) | (colorKey & 0xFFFFu);}
fn gpsKeyColor(key : u32,mask : u32)->vec3f {return gpsUnpackRGB565((key ^ mask) & 0xFFFFu);}
fn gpsPcg(vIn : u32)->u32 {let state=vIn*747796405u+2891336453u;let word=((state>>((state>>28u)+4u)) ^ state)*277803737u;return (word>>22u) ^ word;}
fn gpsHash2(a : u32,b : u32)->u32 {return gpsPcg(a ^ gpsPcg(b));}
fn gpsUnit(state : u32)->f32 {return f32(state)*GPS_U32_TO_UNIT;}
fn gpsBoxMuller(u1 : f32,u2 : f32)->vec2f {let r=sqrt(-2.0*log(max(1e-7,u1)));let theta=GPS_TWO_PI*u2;return vec2f(r*cos(theta),r*sin(theta));}
const GPS_LI2_MAX : f32=1.6449340668482264; 
fn gpsDilog(x : f32)->f32 {var y=-6.09201442e-01;y=y*x+1.79126616e+00;y=y*x+-2.14953223e+00;y=y*x+1.26304372e+00;y=y*x+-4.59069895e-01;y=y*x+-1.87417414e-01;y=y*x+1.99603130e+00;y=y*x+5.99669467e-05;let s=1.0-x;if (s>0.0) {y+=s*log(max(s,1e-37));}
return y;}
fn gpsInvDilog(x : f32)->f32 {let t=min(x/GPS_LI2_MAX,1.0);var y=-1.27463503e+01;y=y*t+5.88993459e+01;y=y*t+-1.16025780e+02;y=y*t+1.26945827e+02;y=y*t+-8.43108826e+01;y=y*t+3.48799862e+01;y=y*t+-8.89606235e+00;y=y*t+1.38640936e+00;y=y*t+-7.80640876e-01;y=y*t+1.64841888e+00;y=y*t+-2.82836687e-05;return y;}
fn gpsCorrectedBoxMuller(u1 : f32,u2 : f32,alpha : f32)->vec2f {var a=(1.0/max(alpha,1e-37))*gpsInvDilog((1.0-u1)*gpsDilog(alpha));a=clamp(a,1e-37,1.0);let r=sqrt(max(-2.0*log(a),0.0));let theta=GPS_TWO_PI*u2;return vec2f(r*cos(theta),r*sin(theta));}
const GPS_POISSON_SMALL_MEAN : f32=12.0;fn gpsPoisson(seed : u32,lambda : f32)->u32 {let st1=gpsPcg(seed);if (lambda<GPS_POISSON_SMALL_MEAN) {let u=gpsUnit(st1);var p=exp(-lambda);var cdf=p;var k=0u;loop {if (u<cdf || (f32(k)>lambda && p<1e-7)) {break;}
k=k+1u;p=p*lambda/f32(k);cdf=cdf+p;}
return k;}
let st2=gpsPcg(st1);let w=gpsBoxMuller(gpsUnit(st1),gpsUnit(st2)).x;let w2=w*w;let w3=w2*w;let w4=w2*w2;let s=sqrt(lambda);let invS=1.0/s;let invL=1.0/lambda;var kf=lambda+s*w+(w2-1.0)/6.0;kf+=invS*(-(1.0/36.0)*w-(1.0/72.0)*w3);kf+=invL*(-(8.0/405.0)+(7.0/810.0)*w2+(1.0/270.0)*w4);return u32(max(i32(round(kf)),0));}
fn gpsGaussianValue(conic : vec3f,d : vec2f)->f32 {let power=-0.5*(conic.x*d.x*d.x+conic.z*d.y*d.y)-conic.y*d.x*d.y;return exp(power);}
`;s.IncludesShadersStoreWGSL[Be]||(s.IncludesShadersStoreWGSL[Be]=Ve);var V={name:Be,shader:Ve},He=`gpsPartitionComputeShader`,Ue=`#include<gaussianPointSplatting>
@group(0) @binding(0) var<storage,read> cdf : array<u32>;@group(0) @binding(1) var<storage,read> pointCount : array<u32>;@group(0) @binding(2) var<storage,read_write> partTable : array<u32>;fn gpsFindGaussian(p : u32,count : u32)->u32 {var lo=0u;var hi=count;loop {if (lo+1u>=hi) {break;}
let mid=(lo+hi)>>1u;if (cdf[mid]<=p) {lo=mid;} else {hi=mid;}}
return lo;}
@compute @workgroup_size(256,1,1)
fn main(@builtin(global_invocation_id) gid : vec3u) {let k=gid.x;if (k>GPS_PARTITION_BUCKETS) {return;}
let total=pointCount[0];let count=arrayLength(&cdf);if (total==0u || count==0u) {partTable[k]=0u;return;}
var pk=u32(f32(k)/f32(GPS_PARTITION_BUCKETS)*f32(total));if (pk>total-1u) {pk=total-1u;}
partTable[k]=gpsFindGaussian(pk,count);}
`;s.ShadersStoreWGSL[He]||(s.ShadersStoreWGSL[He]=Ue);var We=[V];for(let e of We)s.IncludesShadersStoreWGSL[e.name]||(s.IncludesShadersStoreWGSL[e.name]=e.shader);var Ge={name:He,shader:Ue},Ke=`gpsPreprocessComputeShader`,qe=`#include<gaussianPointSplatting>
#include<gaussianSplattingShared>
@group(0) @binding(0) var<storage,read> means : array<vec4f>;@group(0) @binding(1) var<storage,read> colorOpacity : array<u32>;@group(0) @binding(2) var<storage,read_write> weights : array<u32>;@group(0) @binding(3) var<storage,read_write> gsData : array<GpsScreen>;@group(0) @binding(4) var<uniform> uniforms : GpsUniforms;@group(0) @binding(5) var<storage,read> cov3d : array<u32>; 
@group(0) @binding(6) var<storage,read> sh : array<u32>; 
@group(0) @binding(7) var<storage,read> parts : array<GpsPart>; 
@group(0) @binding(8) var<storage,read> hiZ : array<f32>; 
fn gpsHiZLevelOffset(l : u32,baseW : u32,baseH : u32)->u32 {var off=0u;for (var i=0u; i<l; i=i+1u) {off+=max(1u,baseW>>i)*max(1u,baseH>>i);}
return off;}
fn gpsHiZOccluded(center : vec2f,footR : f32,viewDepth : f32)->bool {let baseW=u32(uniforms.hiZInfo.x);let baseH=u32(uniforms.hiZInfo.y);let numLevels=u32(uniforms.hiZInfo.z);let minx=i32(floor(center.x-footR));let maxx=i32(ceil(center.x+footR));let miny=i32(floor(center.y-footR));let maxy=i32(ceil(center.y+footR));let d=f32(max(maxx-minx,maxy-miny)+1);var lod=i32(ceil(log2(max(d,1.0)*0.5)));lod=clamp(lod,0,i32(numLevels)-1);let L=u32(lod);let lw=max(1u,baseW>>L);let lh=max(1u,baseH>>L);let tile=1u<<L;let off=gpsHiZLevelOffset(L,baseW,baseH);let tx0=min(u32(max(minx,0))/tile,lw-1u);let tx1=min(u32(max(maxx,0))/tile,lw-1u);let ty0=min(u32(max(miny,0))/tile,lh-1u);let ty1=min(u32(max(maxy,0))/tile,lh-1u);var zMax=0.0;for (var ty=ty0; ty<=ty1; ty=ty+1u) {let row=off+ty*lw;for (var tx=tx0; tx<=tx1; tx=tx+1u) {zMax=max(zMax,hiZ[row+tx]);}}
return zMax<viewDepth;}
#if SH_DEGREE>0
#if SH_DEGREE==1
const GPS_SH_WORDS : u32=3u; 
#elif SH_DEGREE==2
const GPS_SH_WORDS : u32=6u; 
#elif SH_DEGREE==3
const GPS_SH_WORDS : u32=12u; 
#else
const GPS_SH_WORDS : u32=18u; 
#endif
fn gpsShByte(baseWord : u32,s : u32)->f32 {let w=sh[baseWord+(s>>2u)];let b=(w>>(8u*(s & 3u))) & 0xFFu;return f32(b)*(2.0/255.0)-1.0;}
fn gpsShCoeff(baseWord : u32,j : u32)->vec3f {let s=j*3u;return vec3f(gpsShByte(baseWord,s),gpsShByte(baseWord,s+1u),gpsShByte(baseWord,s+2u));}
#if SH_DEGREE==1
const GPS_SH_DIM : u32=3u;
#elif SH_DEGREE==2
const GPS_SH_DIM : u32=8u;
#elif SH_DEGREE==3
const GPS_SH_DIM : u32=15u;
#else
const GPS_SH_DIM : u32=24u;
#endif
fn gpsEvalShDelta(g : u32,dir : vec3f,so1 : f32,so2 : f32,so3 : f32,so4 : f32)->vec3f {let base=g*GPS_SH_WORDS;var coeffs : array<vec3<f32>,25>;for (var j=0u; j<GPS_SH_DIM; j=j+1u) {coeffs[1u+j]=gpsShCoeff(base,j);}
return computeColorFromSHDegree(dir,coeffs,so1,so2,so3,so4);}
#endif
@compute @workgroup_size(256,1,1)
fn main(@builtin(global_invocation_id) gid : vec3u) {let g=gid.y*65535u*256u+gid.x;let count=u32(uniforms.params0.x);if (g>=count) {return;}
weights[g]=0u;let mean=means[g].xyz;let partIndex=u32(means[g].w);let pdata=parts[partIndex];let partWorld=pdata.world;let near=uniforms.resNearFar.z;let far=uniforms.resNearFar.w;let worldPos=(partWorld*vec4f(mean,1.0)).xyz;let camspace=uniforms.view*vec4f(worldPos,1.0);let clip=uniforms.viewProjection*vec4f(worldPos,1.0);if (clip.w<=0.0) {return;}
let viewDepth=select(camspace.z,-camspace.z,uniforms.focal.z>0.5);let projectedDepth=(u32(uniforms.misc.w) & 2u) != 0u;if (!projectedDepth && (viewDepth<=near || (far>0.0 && viewDepth>=far))) {return;}
let ndc=clip.xyz/clip.w;if (ndc.x<-1.3 || ndc.x>1.3 || ndc.y<-1.3 || ndc.y>1.3) {return;}
let px=(ndc.x*0.5+0.5)*uniforms.pixelMap.x+uniforms.pixelMap.z;let py=(ndc.y*0.5+0.5)*uniforms.pixelMap.y+uniforms.pixelMap.w;let covFactor=bitcast<f32>(cov3d[4u*g+3u]);let p0=unpack2x16float(cov3d[4u*g+0u])*covFactor; 
let p1=unpack2x16float(cov3d[4u*g+1u])*covFactor; 
let p2=unpack2x16float(cov3d[4u*g+2u])*covFactor; 
let covA=vec3f(p0.x,p0.y,p1.x); 
let covB=vec3f(p1.y,p2.x,p2.y); 
let isOrtho=uniforms.focal.w>0.5;let modelView=uniforms.view*partWorld;var cov2d : mat3x3f;if ((u32(uniforms.misc.w) & 1u) != 0u) {cov2d=gpsCov2D(covA,covB,modelView,uniforms.projection,clip,uniforms.pixelMap.xy);} else {cov2d=computeCov2D(covA,covB,modelView,camspace.xyz,uniforms.focal.xy,isOrtho);}
cov2d=cov2d*0.25;let detOrig=cov2d[0][0]*cov2d[1][1]-cov2d[0][1]*cov2d[0][1];let kernelSize=uniforms.params0.y;cov2d[0][0]+=kernelSize;cov2d[1][1]+=kernelSize;let a=cov2d[0][0];let b=cov2d[0][1];let cc=cov2d[1][1];let det=a*cc-b*b;if (det<=0.0) {return;}
let lambda1=(a+cc)*0.5+length(vec2f((a-cc)*0.5,b));let minPixelSize=uniforms.misc.y;if (minPixelSize>0.0 && 4.0*uniforms.misc.x*sqrt(2.0*lambda1)<minPixelSize) {return;}
if (uniforms.hiZInfo.w>0.5) {let footR=3.0*sqrt(max(lambda1,0.0)); 
var nearestDepth=viewDepth;if (projectedDepth) {let low=((vec2f(px,py)-footR-uniforms.pixelMap.zw)/uniforms.pixelMap.xy)*2.0-1.0;let high=((vec2f(px,py)+footR-uniforms.pixelMap.zw)/uniforms.pixelMap.xy)*2.0-1.0;var depths=vec4f(
gpsProjectedDepth(uniforms.inverseProjection,low,camspace.z).x,
gpsProjectedDepth(uniforms.inverseProjection,high,camspace.z).x,
gpsProjectedDepth(uniforms.inverseProjection,vec2f(low.x,high.y),camspace.z).x,
gpsProjectedDepth(uniforms.inverseProjection,vec2f(high.x,low.y),camspace.z).x);if ((u32(uniforms.misc.w) & 4u) != 0u) {depths=vec4f(1.0)-depths;}
nearestDepth=min(min(depths.x,depths.y),min(depths.z,depths.w));}
if (gpsHiZOccluded(vec2f(px,py),footR,nearestDepth)) {return;}}
let compensation=select(1.0,sqrt(max(0.0,detOrig/det)),uniforms.depthNorm.w>0.5);let invDet=1.0/det;let conic=vec3f(cc*invDet,-b*invDet,a*invDet);let chol0=sqrt(a);let chol1=b/chol0;let chol2=sqrt(max(0.0,cc-chol1*chol1));let rgba=colorOpacity[g];let baseColor=vec3f(f32(rgba & 0xFFu),f32((rgba>>8u) & 0xFFu),f32((rgba>>16u) & 0xFFu))/255.0;let baseOpacity=f32((rgba>>24u) & 0xFFu)/255.0;if (baseOpacity==0.0) {return;}
if (uniforms.depthNorm.z>0.5) {let clipMin=pdata.dbg0.xyz;let clipMax=vec3f(pdata.dbg0.w,pdata.dbg1.x,pdata.dbg1.y);if (any(worldPos<clipMin) || any(worldPos>clipMax)) {return;}
if (baseOpacity<pdata.dbg1.z || baseOpacity>pdata.dbg1.w) {return;}
let det3d=p0.x*(p1.y*p2.y-p2.x*p2.x)-p0.y*(p0.y*p2.y-p2.x*p1.x)+p1.x*(p0.y*p2.x-p1.y*p1.x);let splatSize=pow(abs(det3d),1.0/6.0);if (splatSize<pdata.dbg2.x || splatSize>pdata.dbg2.y) {return;}}
var color=baseColor*pdata.dbg3.x;var opacity=clamp(baseOpacity*pdata.vis.x*pdata.dbg2.z*compensation,0.0,1.0);let saturate=pdata.dbg2.w>0.5;
#if SH_DEGREE>0
{let worldRot=mat3x3f(partWorld[0].xyz,partWorld[1].xyz,partWorld[2].xyz);let dir=normalize(gpsInverseMat3(worldRot)*(worldPos-uniforms.camPosDeg.xyz));color+=gpsEvalShDelta(g,dir,pdata.dbg3.y,pdata.dbg3.z,pdata.dbg3.w,pdata.dbg4.x);}
#endif
let lambdaMax=gpsPointIntensity(opacity);var importance : f32;if (saturate) {importance=4.0*GPS_TWO_PI*sqrt(det)*lambdaMax*uniforms.params0.z;} else {importance=GPS_TWO_PI*sqrt(det)*gpsDilog(opacity)*uniforms.params0.z;}
let res=uniforms.resNearFar.xy;let halfExtent=sqrt(8.0*vec2f(a,cc));let rectMin=clamp(floor(vec2f(px,py)-halfExtent),vec2f(0.0),res);let rectMax=clamp(ceil(vec2f(px,py)+halfExtent),vec2f(0.0),res);let rectSize=rectMax-rectMin;let rectImportance=lambdaMax*rectSize.x*rectSize.y*uniforms.params0.z;let useRect=rectImportance<importance;let chosen=select(importance,rectImportance,useRect);if (chosen<1e-4) {return;}
let seed=gpsHash2(g,u32(uniforms.params0.w));let numPoints=gpsPoisson(gpsPcg(seed),chosen);if (numPoints==0u) {return;}
var s : GpsScreen;s.pmConicXY=vec4f(px,py,conic.x,conic.y);s.conicZChol=vec4f(conic.z,chol0,chol1,chol2);s.colorOp=vec4f(color,opacity);let dmin=uniforms.depthNorm.x;let dmax=uniforms.depthNorm.y;let dord=clamp((viewDepth-dmin)/max(dmax-dmin,1e-6),0.0,1.0);let flags=select(0u,GPS_FLAG_SATURATE,saturate) | select(0u,GPS_FLAG_SCREEN_RECT,useRect);let rmin=vec2u(rectMin);let rmax=vec2u(rectMax);let depthKey=select(u32(dord*f32(GPS_DEPTH_MAX_CODE)),bitcast<u32>(camspace.z),projectedDepth);s.depth=vec4u(depthKey,flags,rmin.x | (rmin.y<<16u),rmax.x | (rmax.y<<16u));gsData[g]=s;weights[g]=numPoints;}
`;s.ShadersStoreWGSL[Ke]||(s.ShadersStoreWGSL[Ke]=qe);var Je=[V,le];for(let e of Je)s.IncludesShadersStoreWGSL[e.name]||(s.IncludesShadersStoreWGSL[e.name]=e.shader);var Ye={name:Ke,shader:qe},Xe=`gpsResolveComputeShader`,Ze=`#include<gaussianPointSplatting>
struct GpsResolveParams {resolution : vec2f, 
outResolution : vec2f,
depthNorm : vec2f, 
colorMask : vec2f, 
upsample : vec4f, 
misc2 : vec4f, 
projZ : vec4f, 
inverseProjection : mat4x4f,
occlusion : vec4f, };@group(0) @binding(0) var<storage,read_write> accumBuffer : array<vec4f>;@group(0) @binding(1) var<uniform> params : GpsResolveParams;@group(0) @binding(2) var<storage,read_write> imageBuffer : array<atomic<u32>>;@group(0) @binding(3) var<storage,read_write> accumDepth : array<f32>;@group(0) @binding(4) var<storage,read_write> hiZ : array<f32>; 
@group(0) @binding(5) var<storage,read_write> accumCount : array<u32>; 
const GPS_HIZ_FAR : f32=1e30; 
@compute @workgroup_size(8,8,1)
fn main(@builtin(global_invocation_id) gid : vec3u) {let res=vec2u(params.resolution); 
if (gid.x>=res.x || gid.y>=res.y) {return;}
let idx=gid.y*res.x+gid.x; 
let raw=atomicLoad(&imageBuffer[idx]);var hitColor=vec3f(0.0,0.0,0.0);var hit=0.0;var depth=1.0;var occlVz=GPS_HIZ_FAR;var viewZ=0.0;if (raw != GPS_DEPTH_CLEAR) {hitColor=gpsKeyColor(raw,u32(params.colorMask.x))*params.colorMask.y;hit=1.0;let dq=f32(raw>>16u)/f32(GPS_DEPTH_MAX_CODE);let vz=params.depthNorm.x+dq*(params.depthNorm.y-params.depthNorm.x);occlVz=vz+(params.depthNorm.y-params.depthNorm.x)/f32(GPS_DEPTH_MAX_CODE);depth=(params.projZ.x*vz+params.projZ.z)/(params.projZ.y*vz+params.projZ.w);if (params.misc2.w>0.5) {depth=select(vz,1.0-vz,params.misc2.z>0.5);let outputPixel=vec2f(gid.xy)*params.upsample.x+params.upsample.yz+0.5;let ndcXY=outputPixel/params.outResolution*2.0-1.0;let unprojected=params.inverseProjection*vec4f(ndcXY,depth,1.0);viewZ=unprojected.z/unprojected.w;}}
if (params.occlusion.x>0.5) {hiZ[idx]=occlVz;}
atomicStore(&imageBuffer[idx],GPS_DEPTH_CLEAR);let n=u32(params.upsample.x);let outRes=vec2u(params.outResolution);let gen=u32(params.upsample.w);let premult=hitColor*hit;if (params.misc2.y>0.5) {for (var dy=0u; dy<n; dy=dy+1u) {for (var dx=0u; dx<n; dx=dx+1u) {let ox2=gid.x*n+dx;let oy2=gid.y*n+dy;if (ox2<outRes.x && oy2<outRes.y) {let oi=oy2*outRes.x+ox2;var outputDepth=depth;var outputHit=hit;if (params.misc2.w>0.5 && hit>0.5) {let ndcXY=(vec2f(f32(ox2),f32(oy2))+0.5)/params.outResolution*2.0-1.0;let projected=gpsProjectedDepth(params.inverseProjection,ndcXY,viewZ);outputDepth=projected.x;outputHit=select(0.0,hit,projected.x>=0.0 && projected.x<=1.0 && projected.y>0.0);}
accumBuffer[oi]=vec4f(hitColor*outputHit,outputHit);accumCount[oi]=(gen<<16u) | 1u;accumDepth[oi]=select(1.0,outputDepth,outputHit>0.5);}}}
return;}
let ox=select(0u,u32(params.upsample.y),n>1u);let oy=select(0u,u32(params.upsample.z),n>1u);let outX=gid.x*n+ox;let outY=gid.y*n+oy;if (outX>=outRes.x || outY>=outRes.y) {return;}
let outIdx=outY*outRes.x+outX;let packed=accumCount[outIdx];let count=select(0u,packed & 0xFFFFu,(packed>>16u)==gen);let t=select(1.0/(f32(count)+1.0),1.0,count==0u);let prev=accumBuffer[outIdx];let newRgb=mix(prev.rgb,premult,t);let newCov=mix(prev.w,hit,t);accumBuffer[outIdx]=vec4f(newRgb,newCov);accumCount[outIdx]=(gen<<16u) | min(count+1u,u32(params.misc2.x));if (hit>0.5) {accumDepth[outIdx]=depth;} else if (count==0u) {accumDepth[outIdx]=1.0;}}
`;s.ShadersStoreWGSL[Xe]||(s.ShadersStoreWGSL[Xe]=Ze);var Qe=[V];for(let e of Qe)s.IncludesShadersStoreWGSL[e.name]||(s.IncludesShadersStoreWGSL[e.name]=e.shader);var $e={name:Xe,shader:Ze},et=`gaussianPointSplattingScan`,tt=`const GpsMaxPointCount : u32=0xFFFFFF00u;fn gpsSaturatingAdd(a : u32,b : u32)->u32 {let sum=a+b;return select(GpsMaxPointCount,sum,sum>=a && sum<=GpsMaxPointCount);}
var<workgroup> gpsScanTemp : array<u32,512>;fn gpsScanExclusive512(t : u32)->u32 {var offset=1u;for (var d=256u; d>0u; d=d>>1u) {workgroupBarrier();if (t<d) {let ai=offset*(2u*t+1u)-1u;let bi=offset*(2u*t+2u)-1u;gpsScanTemp[bi]=gpsSaturatingAdd(gpsScanTemp[bi],gpsScanTemp[ai]);}
offset=offset<<1u;}
var total=0u;if (t==0u) {total=gpsScanTemp[511];gpsScanTemp[511]=0u; }
for (var d=1u; d<512u; d=d<<1u) {offset=offset>>1u;workgroupBarrier();if (t<d) {let ai=offset*(2u*t+1u)-1u;let bi=offset*(2u*t+2u)-1u;let s=gpsScanTemp[ai];gpsScanTemp[ai]=gpsScanTemp[bi];gpsScanTemp[bi]=gpsSaturatingAdd(gpsScanTemp[bi],s);}}
workgroupBarrier();return total;}
`;s.IncludesShadersStoreWGSL[et]||(s.IncludesShadersStoreWGSL[et]=tt);var nt={name:et,shader:tt},rt=`gpsScanAddComputeShader`,it=`#include<gaussianPointSplattingScan>
@group(0) @binding(0) var<storage,read_write> cdf : array<u32>;@group(0) @binding(1) var<storage,read> blockSums : array<u32>;@compute @workgroup_size(256,1,1)
fn main(@builtin(global_invocation_id) gid : vec3u) {let i=gid.y*65535u*256u+gid.x;if (i>=arrayLength(&cdf)) {return;}
cdf[i]=gpsSaturatingAdd(cdf[i],blockSums[i/512u]);}
`;s.ShadersStoreWGSL[rt]||(s.ShadersStoreWGSL[rt]=it);var at=[nt];for(let e of at)s.IncludesShadersStoreWGSL[e.name]||(s.IncludesShadersStoreWGSL[e.name]=e.shader);var ot={name:rt,shader:it},st=`gpsScanBlocksComputeShader`,ct=`#include<gaussianPointSplattingScan>
@group(0) @binding(0) var<storage,read> weights : array<u32>;@group(0) @binding(1) var<storage,read_write> cdf : array<u32>;@group(0) @binding(2) var<storage,read_write> blockSums : array<u32>;@compute @workgroup_size(256,1,1)
fn main(@builtin(local_invocation_id) lid : vec3u,@builtin(workgroup_id) wid : vec3u) {let t=lid.x;let block=wid.y*65535u+wid.x;let base=block*512u;let n=arrayLength(&weights);let i0=base+2u*t;let i1=base+2u*t+1u;gpsScanTemp[2u*t]=select(0u,weights[i0],i0<n);gpsScanTemp[2u*t+1u]=select(0u,weights[i1],i1<n);let total=gpsScanExclusive512(t);if (t==0u) {blockSums[block]=total;}
if (i0<n) {cdf[i0]=gpsScanTemp[2u*t];}
if (i1<n) {cdf[i1]=gpsScanTemp[2u*t+1u];}}
`;s.ShadersStoreWGSL[st]||(s.ShadersStoreWGSL[st]=ct);var lt=[nt];for(let e of lt)s.IncludesShadersStoreWGSL[e.name]||(s.IncludesShadersStoreWGSL[e.name]=e.shader);var ut={name:st,shader:ct},dt=`gpsScanSumsComputeShader`,ft=`#include<gaussianPointSplattingScan>
@group(0) @binding(0) var<storage,read_write> blockSums : array<u32>;@group(0) @binding(1) var<storage,read_write> pointCount : array<u32>;@group(0) @binding(2) var<storage,read_write> indirectArgs : array<u32>;var<workgroup> wgCarry : u32;var<workgroup> wgChunkTotal : u32;@compute @workgroup_size(256,1,1)
fn main(@builtin(local_invocation_id) lid : vec3u) {let t=lid.x;let n=arrayLength(&blockSums);if (t==0u) {wgCarry=0u;}
workgroupBarrier();var chunk=0u;loop {if (chunk>=n) {break;}
let i0=chunk+2u*t;let i1=chunk+2u*t+1u;gpsScanTemp[2u*t]=select(0u,blockSums[i0],i0<n);gpsScanTemp[2u*t+1u]=select(0u,blockSums[i1],i1<n);let total=gpsScanExclusive512(t);if (t==0u) {wgChunkTotal=total;}
workgroupBarrier();if (i0<n) {blockSums[i0]=gpsSaturatingAdd(gpsScanTemp[2u*t],wgCarry);}
if (i1<n) {blockSums[i1]=gpsSaturatingAdd(gpsScanTemp[2u*t+1u],wgCarry);}
workgroupBarrier();if (t==0u) {wgCarry=gpsSaturatingAdd(wgCarry,wgChunkTotal);}
workgroupBarrier();chunk=chunk+512u;}
if (t==0u) {let totalGroups=wgCarry/256u+select(0u,1u,(wgCarry % 256u) != 0u);let gx=min(totalGroups,65535u);let gy=totalGroups/65535u+select(0u,1u,(totalGroups % 65535u) != 0u);pointCount[0]=wgCarry; 
pointCount[1]=totalGroups; 
indirectArgs[0]=gx;indirectArgs[1]=gy;indirectArgs[2]=1u;}}
`;s.ShadersStoreWGSL[dt]||(s.ShadersStoreWGSL[dt]=ft);var pt=[nt];for(let e of pt)s.IncludesShadersStoreWGSL[e.name]||(s.IncludesShadersStoreWGSL[e.name]=e.shader);var mt={name:dt,shader:ft},ht=`gpsSplatComputeShader`,gt=`#include<gaussianPointSplatting>
@group(0) @binding(0) var<storage,read> cdf : array<u32>;@group(0) @binding(1) var<storage,read> gsData : array<GpsScreen>;@group(0) @binding(2) var<storage,read_write> imageBuffer : array<atomic<u32>>;@group(0) @binding(3) var<uniform> uniforms : GpsUniforms;@group(0) @binding(4) var<storage,read> pointCount : array<u32>;@group(0) @binding(5) var<storage,read> partTable : array<u32>; 
fn gpsFindGaussian(p : u32,loInit : u32,hiInit : u32)->u32 {var lo=loInit;var hi=hiInit;loop {if (lo+1u>=hi) {break;}
let mid=(lo+hi)>>1u;if (cdf[mid]<=p) {lo=mid;} else {hi=mid;}}
return lo;}
@compute @workgroup_size(256,1,1)
fn main(@builtin(global_invocation_id) gid : vec3u) {let p=gid.y*65535u*256u+gid.x;let total=pointCount[0];if (p>=total) {return;}
let count=u32(uniforms.params0.x);let bucket=min(u32(max(f32(p)/f32(total)*f32(GPS_PARTITION_BUCKETS),0.0)),GPS_PARTITION_BUCKETS-1u);let loB=select(bucket-1u,0u,bucket==0u);let hiB=min(bucket+2u,GPS_PARTITION_BUCKETS);let g=gpsFindGaussian(p,partTable[loB],min(partTable[hiB]+1u,count));let s=gsData[g];let pixelMean=gpsGetPixelMean(s);let conic=gpsGetConic(s);let chol=gpsGetChol(s);let opacity=s.colorOp.w;let saturate=(s.depth.y & GPS_FLAG_SATURATE) != 0u;var st=gpsHash2(p,u32(uniforms.params0.w));st=gpsPcg(st);let u1=gpsUnit(st);st=gpsPcg(st);let u2=gpsUnit(st);var offset : vec2f;if ((s.depth.y & GPS_FLAG_SCREEN_RECT) != 0u) {let rectMin=vec2f(f32(s.depth.z & 0xFFFFu),f32(s.depth.z>>16u));let rectMax=vec2f(f32(s.depth.w & 0xFFFFu),f32(s.depth.w>>16u));offset=mix(rectMin,rectMax,vec2f(u1,u2))-pixelMean;} else {var z : vec2f;if (saturate) {let r=sqrt(u1)*2.8284271; 
let ang=GPS_TWO_PI*u2;z=vec2f(r*cos(ang),r*sin(ang));} else {z=gpsCorrectedBoxMuller(u1,u2,opacity);}
offset=vec2f(chol.x*z.x,chol.y*z.x+chol.z*z.y);}
let mahalanobis2=conic.x*offset.x*offset.x+2.0*conic.y*offset.x*offset.y+conic.z*offset.y*offset.y;if (mahalanobis2>8.0) {return;}
let pixel=floor(pixelMean+offset);let x=i32(pixel.x);let y=i32(pixel.y);let res=vec2i(vec2u(uniforms.resNearFar.xy));if (x<0 || y<0 || x>=res.x || y>=res.y) {return;}
let alpha=select(opacity*exp(-0.5*mahalanobis2),opacity,saturate);if (alpha<0.00392) { 
return;}
if ((s.depth.y & GPS_FLAG_SCREEN_RECT) != 0u) {st=gpsPcg(st);if (gpsUnit(st)*gpsPointIntensity(opacity)>=gpsPointIntensity(alpha)) {return;}}
st=gpsPcg(st);let dr=gpsUnit(st)-0.5;st=gpsPcg(st);let dg=gpsUnit(st)-0.5;st=gpsPcg(st);let db=gpsUnit(st)-0.5;let dithered=s.colorOp.rgb/uniforms.projectedDepth.z+vec3f(dr/31.0,dg/63.0,db/31.0);var depthKey=s.depth.x;if ((u32(uniforms.misc.w) & 2u) != 0u) {let ndcXY=((pixel+0.5-uniforms.pixelMap.zw)/uniforms.pixelMap.xy)*2.0-1.0;let projected=gpsProjectedDepth(uniforms.inverseProjection,ndcXY,bitcast<f32>(s.depth.x));if (!(projected.x>=0.0 && projected.x<=1.0 && projected.y>0.0)) {return;}
let ordered=select(projected.x,1.0-projected.x,(u32(uniforms.misc.w) & 4u) != 0u);let normalized=clamp((ordered-uniforms.projectedDepth.x)/max(uniforms.projectedDepth.y-uniforms.projectedDepth.x,1e-6),0.0,1.0);depthKey=u32(normalized*f32(GPS_DEPTH_MAX_CODE));}
let key=gpsPackKey(depthKey,gpsPackRGB565(dithered) ^ u32(uniforms.misc.z));let idx=u32(y)*u32(res.x)+u32(x);if (atomicLoad(&imageBuffer[idx])<=key) {return;}
atomicMin(&imageBuffer[idx],key);}
`;s.ShadersStoreWGSL[ht]||(s.ShadersStoreWGSL[ht]=gt);var _t=[V];for(let e of _t)s.IncludesShadersStoreWGSL[e.name]||(s.IncludesShadersStoreWGSL[e.name]=e.shader);var vt={name:ht,shader:gt};re();var yt=256,bt=512,H=65535,xt=0xffffffff;function St(e){let t=e.m;return t[2]!==0||t[6]!==0||t[3]!==0||t[7]!==0}function Ct(e){return e<1?0:Math.ceil((e===1?3:e===2?8:e===3?15:24)*3/4)*4}var wt=class{_getMaxStorageBufferSize(){let e=0x8000000,t=this._engine.currentLimits;return t?Math.min(t.maxStorageBufferBindingSize||e,t.maxBufferSize||e):e}supportsWorkload(e,t,n,r){let i=this._getMaxStorageBufferSize();return e*Math.max(64,Ct(t))<=i&&n*r*4*Float32Array.BYTES_PER_ELEMENT<=i}constructor(e){this._preprocessShDegree=-1,this._means=null,this._colorOpacity=null,this._cov3d=null,this._sh=null,this._shDegree=0,this._weights=null,this._gsData=null,this._cdf=null,this._blockSums=null,this._gaussianCount=0,this._numBlocks=0,this.pointScale=1,this.kernelSize=.3,this.minPixelSize=0,this.rightHandedSystem=!1,this.debugActive=0,this.isOrthographic=!1,this.compensation=!1,this.occlusionCulling=!1,this._imageBuffer=null,this._accumBuffer=null,this._accumDepth=null,this._accumCount=null,this._hiZ=null,this._hiZLevels=[],this._hiZBuildParams=[],this._boundHiZParams=null,this._width=0,this._height=0,this._outWidth=0,this._outHeight=0,this._upsampleN=1,this._jitterX=0,this._jitterY=0,this._view=null,this._viewProjection=null,this._projection=null,this._inverseProjection=null,this._projectedDepth=!1,this._reverseDepth=!1,this._projectedDepthSpan=new Float32Array([0,1]),this._near=.1,this._far=1e3,this._focalX=1e3,this._focalY=1e3,this._camX=0,this._camY=0,this._camZ=0,this._viewZMin=.1,this._viewZMax=1e3,this._projZ=new Float32Array([0,1,0,0]),this._frameIndex=0,this._parts=null,this._partBuffers=[],this._partUseFrames=[],this._partSlot=0,this._partCount=0,this._prevPartData=new Float32Array,this._accumGeneration=0,this._lastRenderedGeneration=-1,this._prevVp=new Float32Array(16),this._hasPrevVp=!1,this.maxAccumFrames=255,this._engine=e,this._preprocessBindings={means:{group:0,binding:0},colorOpacity:{group:0,binding:1},weights:{group:0,binding:2},gsData:{group:0,binding:3},uniforms:{group:0,binding:4},cov3d:{group:0,binding:5},sh:{group:0,binding:6},parts:{group:0,binding:7},hiZ:{group:0,binding:8}},this._scanBlocksCs=new P(`gpsScanBlocks`,e,`gpsScanBlocks`,{bindingsMapping:{weights:{group:0,binding:0},cdf:{group:0,binding:1},blockSums:{group:0,binding:2}}}),this._scanSumsCs=new P(`gpsScanSums`,e,`gpsScanSums`,{bindingsMapping:{blockSums:{group:0,binding:0},pointCount:{group:0,binding:1},indirectArgs:{group:0,binding:2}}}),this._scanAddCs=new P(`gpsScanAdd`,e,`gpsScanAdd`,{bindingsMapping:{cdf:{group:0,binding:0},blockSums:{group:0,binding:1}}}),this._partitionCs=new P(`gpsPartition`,e,`gpsPartition`,{bindingsMapping:{cdf:{group:0,binding:0},pointCount:{group:0,binding:1},partTable:{group:0,binding:2}}}),this._hiZBuildCs=new P(`gpsHiZBuild`,e,`gpsHiZBuild`,{bindingsMapping:{hiZ:{group:0,binding:0},params:{group:0,binding:1}}});let t={cdf:{group:0,binding:0},gsData:{group:0,binding:1},imageBuffer:{group:0,binding:2},uniforms:{group:0,binding:3},pointCount:{group:0,binding:4},partTable:{group:0,binding:5}};this._splatCs=new P(`gpsSplat`,e,`gpsSplat`,{bindingsMapping:t});let n={accumBuffer:{group:0,binding:0},params:{group:0,binding:1},imageBuffer:{group:0,binding:2},accumDepth:{group:0,binding:3},hiZ:{group:0,binding:4},accumCount:{group:0,binding:5}};this._resolveCs=new P(`gpsResolve`,e,`gpsResolve`,{bindingsMapping:n}),this._uniforms=new c(e),this._uniforms.addUniform(`view`,16),this._uniforms.addUniform(`viewProjection`,16),this._uniforms.addUniform(`resNearFar`,4),this._uniforms.addUniform(`params0`,4),this._uniforms.addUniform(`focal`,4),this._uniforms.addUniform(`camPosDeg`,4),this._uniforms.addUniform(`depthNorm`,4),this._uniforms.addUniform(`hiZInfo`,4),this._uniforms.addUniform(`misc`,4),this._uniforms.addUniform(`pixelMap`,4),this._uniforms.addUniform(`projection`,16),this._uniforms.addUniform(`inverseProjection`,16),this._uniforms.addUniform(`projectedDepth`,4),this._resolveParams=new c(e),this._resolveParams.addUniform(`resolution`,2),this._resolveParams.addUniform(`outResolution`,2),this._resolveParams.addUniform(`depthNorm`,2),this._resolveParams.addUniform(`colorMask`,2),this._resolveParams.addUniform(`upsample`,4),this._resolveParams.addUniform(`misc2`,4),this._resolveParams.addUniform(`projZ`,4),this._resolveParams.addUniform(`inverseProjection`,16),this._resolveParams.addUniform(`occlusion`,4),this._pointCount=new L(e,4*Uint32Array.BYTES_PER_ELEMENT),this._indirectArgs=new L(e,3*Uint32Array.BYTES_PER_ELEMENT,98),this._partition=new L(e,65537*Uint32Array.BYTES_PER_ELEMENT),this._createPreprocessCs(0),this._splatCs.setUniformBuffer(`uniforms`,this._uniforms),this._resolveCs.setUniformBuffer(`params`,this._resolveParams),this._scanSumsCs.setStorageBuffer(`pointCount`,this._pointCount),this._scanSumsCs.setStorageBuffer(`indirectArgs`,this._indirectArgs),this._partitionCs.setStorageBuffer(`pointCount`,this._pointCount),this._partitionCs.setStorageBuffer(`partTable`,this._partition),this._splatCs.setStorageBuffer(`pointCount`,this._pointCount),this._splatCs.setStorageBuffer(`partTable`,this._partition)}_createPreprocessCs(e){this._preprocessShDegree=e;let t={...this._preprocessBindings};e<=0&&delete t.sh,this._preprocessCs=new P(`gpsPreprocess`,this._engine,`gpsPreprocess`,{bindingsMapping:t,defines:[`#define SH_DEGREE `+e]}),this._preprocessCs.setUniformBuffer(`uniforms`,this._uniforms),this._parts&&this._preprocessCs.setStorageBuffer(`parts`,this._parts),this._hiZ&&this._preprocessCs.setStorageBuffer(`hiZ`,this._hiZ)}get accumBuffer(){return this._accumBuffer}get accumDepthBuffer(){return this._accumDepth}get renderedFrameCount(){return this._frameIndex}get accumulationVersion(){return this._accumGeneration}get pixelCycleLength(){return this._upsampleN*this._upsampleN}async readPointCountAsync(){let e=await this._pointCount.read(0,Uint32Array.BYTES_PER_ELEMENT);return new Uint32Array(e.buffer,e.byteOffset,1)[0]}get width(){return this._width}get height(){return this._height}get outputWidth(){return this._outWidth}get outputHeight(){return this._outHeight}get gaussianCount(){return this._gaussianCount}isReady(){return this._preprocessCs.isReady()&&this._scanBlocksCs.isReady()&&this._scanSumsCs.isReady()&&this._scanAddCs.isReady()&&this._partitionCs.isReady()&&this._splatCs.isReady()&&this._resolveCs.isReady()&&(!this.occlusionCulling||this._hiZBuildCs.isReady())}updateSplats(e,t,n,r,i,a){if(this._disposeGaussianBuffers(),this._gaussianCount=a,this._shDegree=r?i:0,this._shDegree!==this._preprocessShDegree&&this._createPreprocessCs(this._shDegree),a===0)return;this._numBlocks=Math.ceil(a/bt);let o=this._engine;this._means=new L(o,a*4*Float32Array.BYTES_PER_ELEMENT),this._means.update(e),this._cov3d=new L(o,a*4*Uint32Array.BYTES_PER_ELEMENT),this._cov3d.update(t),r&&this._shDegree>0?(this._sh=new L(o,r.byteLength),this._sh.update(r)):this._sh=new L(o,Float32Array.BYTES_PER_ELEMENT),this._colorOpacity=new L(o,a*Uint32Array.BYTES_PER_ELEMENT),this._colorOpacity.update(n),this._weights=new L(o,a*Uint32Array.BYTES_PER_ELEMENT),this._cdf=new L(o,a*Uint32Array.BYTES_PER_ELEMENT),this._blockSums=new L(o,this._numBlocks*Uint32Array.BYTES_PER_ELEMENT),this._gsData=new L(o,a*64),this._preprocessCs.setStorageBuffer(`means`,this._means),this._preprocessCs.setStorageBuffer(`colorOpacity`,this._colorOpacity),this._preprocessCs.setStorageBuffer(`weights`,this._weights),this._preprocessCs.setStorageBuffer(`gsData`,this._gsData),this._preprocessCs.setStorageBuffer(`cov3d`,this._cov3d),this._shDegree>0&&this._preprocessCs.setStorageBuffer(`sh`,this._sh),this._scanBlocksCs.setStorageBuffer(`weights`,this._weights),this._scanBlocksCs.setStorageBuffer(`cdf`,this._cdf),this._scanBlocksCs.setStorageBuffer(`blockSums`,this._blockSums),this._scanSumsCs.setStorageBuffer(`blockSums`,this._blockSums),this._scanAddCs.setStorageBuffer(`cdf`,this._cdf),this._scanAddCs.setStorageBuffer(`blockSums`,this._blockSums),this._partitionCs.setStorageBuffer(`cdf`,this._cdf),this._splatCs.setStorageBuffer(`cdf`,this._cdf),this._splatCs.setStorageBuffer(`gsData`,this._gsData),this.resetAccumulation()}resetAccumulation(){this._accumGeneration=this._accumGeneration+1&65535}setCamera(e,t,n,r,i,a,o,s,c,l,u){this._view=e,this._viewProjection=t,this._near=n,this._far=r,this._focalX=i,this._focalY=a,this._camX=o,this._camY=s,this._camZ=c,this._viewZMin=l,this._viewZMax=u}setProjectionZ(e,t,n,r){this._projZ[0]=e,this._projZ[1]=t,this._projZ[2]=n,this._projZ[3]=r,this._projection=null,this._inverseProjection=null,this._projectedDepth=!1}setProjectionMatrix(e,t,n=!1){let r=e.m;this.setProjectionZ(r[10],r[11],r[14],r[15]),this._projection=e,this._inverseProjection=t,this._projectedDepth=St(e),this._reverseDepth=n}_getProjectedDepthSpan(e=1,t=1){let n=this._inverseProjection.m,r=this.rightHandedSystem?-1:1,i=r*this._viewZMin,a=r*this._viewZMax;if((n[10]-i*n[11])*(n[10]-a*n[11])<=0)return this._projectedDepthSpan[0]=0,this._projectedDepthSpan[1]=1,this._projectedDepthSpan;let o=1,s=0;for(let r=0;r<8;r++){let c=r&1?e:-1,l=r&2?t:-1,u=r&4?a:i,d=(u*(n[3]*c+n[7]*l+n[15])-(n[2]*c+n[6]*l+n[14]))/(n[10]-u*n[11]),f=Math.max(0,Math.min(1,this._reverseDepth?1-d:d));o=Math.min(o,f),s=Math.max(s,f)}return this._projectedDepthSpan[0]=o,this._projectedDepthSpan[1]=Math.max(o+1e-6,s),this._projectedDepthSpan}_matchesPartData(e,t){let n=t*40;if(!this._parts||this._partCount!==t||this._prevPartData.length!==n)return!1;for(let t=0;t<n;t++)if(this._prevPartData[t]!==e[t])return!1;return!0}setPartData(e,t){let n=this._engine,r=t*40,i=!this._matchesPartData(e,t);this._partCount!==t&&(this._disposePartBuffers(),this._partCount=t);let a=n.frameId;if(!i)this._parts&&(this._partUseFrames[this._partSlot]=a);else{if(this._prevPartData.length!==r&&(this._prevPartData=new Float32Array(r)),this._prevPartData.set(e),this.resetAccumulation(),!this._parts||this._partUseFrames[this._partSlot]===a){let e=0;for(;e<this._partBuffers.length&&this._partUseFrames[e]===a;)e++;e===this._partBuffers.length&&(this._partBuffers.push(new L(n,r*Float32Array.BYTES_PER_ELEMENT)),this._partUseFrames.push(-1)),this._partSlot=e,this._parts=this._partBuffers[e],this._preprocessCs.setStorageBuffer(`parts`,this._parts)}this._partUseFrames[this._partSlot]=a,this._parts.update(e)}}_disposePartBuffers(){for(let e of this._partBuffers)e.dispose();this._partBuffers.length=0,this._partUseFrames.length=0,this._partSlot=0,this._parts=null}_ensurePixelBuffers(e,t,n,r){let i=this._engine,a=e!==this._width||t!==this._height||!this._imageBuffer,o=n!==this._outWidth||r!==this._outHeight||!this._accumBuffer;if(a){this._width=e,this._height=t;let n=e*t;this._imageBuffer?.dispose(),this._imageBuffer=new L(i,n*Uint32Array.BYTES_PER_ELEMENT);let r=new Uint32Array(n);r.fill(xt),this._imageBuffer.update(r),this._splatCs.setStorageBuffer(`imageBuffer`,this._imageBuffer),this._resolveCs.setStorageBuffer(`imageBuffer`,this._imageBuffer)}if(!this._hiZ||this.occlusionCulling!==this._hiZLevels.length>0||this.occlusionCulling&&a){this._hiZLevels=[];let n=1;if(this.occlusionCulling){n=0;let r=Math.floor(Math.log2(Math.max(e,t)))+1;for(let i=0;i<r;i++){let r=Math.max(1,e>>i),a=Math.max(1,t>>i);this._hiZLevels.push({offset:n,w:r,h:a}),n+=r*a}}this._hiZ?.dispose(),this._hiZ=new L(i,n*Float32Array.BYTES_PER_ELEMENT),this._hiZ.update(new Float32Array(n).fill(1e30)),this._preprocessCs.setStorageBuffer(`hiZ`,this._hiZ),this._resolveCs.setStorageBuffer(`hiZ`,this._hiZ),this._hiZBuildCs.setStorageBuffer(`hiZ`,this._hiZ);for(let e of this._hiZBuildParams)e.dispose();this._hiZBuildParams=[],this._boundHiZParams=null;for(let e=1;e<this._hiZLevels.length;e++){let t=this._hiZLevels[e-1],n=this._hiZLevels[e],r=new c(i);r.addUniform(`src`,4),r.addUniform(`dst`,4),r.updateUInt4(`src`,t.offset,t.w,t.h,0),r.updateUInt4(`dst`,n.offset,n.w,n.h,0),r.update(),this._hiZBuildParams.push(r)}}if(o){this._outWidth=n,this._outHeight=r;let e=n*r;this._accumBuffer?.dispose(),this._accumBuffer=new L(i,e*4*Float32Array.BYTES_PER_ELEMENT),this._accumDepth?.dispose(),this._accumDepth=new L(i,e*Float32Array.BYTES_PER_ELEMENT),this._accumCount?.dispose(),this._accumCount=new L(i,e*Uint32Array.BYTES_PER_ELEMENT),this._resolveCs.setStorageBuffer(`accumBuffer`,this._accumBuffer),this._resolveCs.setStorageBuffer(`accumDepth`,this._accumDepth),this._resolveCs.setStorageBuffer(`accumCount`,this._accumCount),this.resetAccumulation()}}renderToBuffer(e,t,n=e,r=t,i=1,a=0,o=0){if(e<=0||t<=0||n<=0||r<=0||(this._upsampleN=Math.max(1,Math.round(i)),this._jitterX=a,this._jitterY=o,this._ensurePixelBuffers(e,t,n,r),this._gaussianCount===0||!this._parts||!this._view||!this._viewProjection||!this.isReady()))return!1;let s=this._viewProjection.m,c=!this._hasPrevVp;for(let e=0;e<16;e++)if(Math.abs(s[e]-this._prevVp[e])>1e-5){c=!0;break}c&&(this.resetAccumulation(),this._prevVp.set(s),this._hasPrevVp=!0);let l=this._accumGeneration!==this._lastRenderedGeneration;this._lastRenderedGeneration=this._accumGeneration;let u=this._upsampleN,d=(u/2-this._jitterX-.5)/u,f=(u/2-this._jitterY-.5)/u,p=Math.imul(this._frameIndex+1,0x9e3779b1)>>>16&65535,m=this._shDegree>0?8:1;this._uniforms.updateMatrix(`view`,this._view),this._uniforms.updateMatrix(`viewProjection`,this._viewProjection),this._uniforms.updateFloat4(`resNearFar`,e,t,this._near,this._far),this._uniforms.updateFloat4(`params0`,this._gaussianCount,this.kernelSize*.25/(u*u),this.pointScale,this._frameIndex%65536),this._uniforms.updateFloat4(`focal`,this._focalX,this._focalY,+!!this.rightHandedSystem,+!!this.isOrthographic),this._uniforms.updateFloat4(`camPosDeg`,this._camX,this._camY,this._camZ,this._shDegree),this._uniforms.updateFloat4(`depthNorm`,this._viewZMin,this._viewZMax,this.debugActive,+!!this.compensation),this._uniforms.updateFloat4(`hiZInfo`,e,t,this._hiZLevels.length,this.occlusionCulling&&!l?1:0);let h=+!!this._projection|(this._projectedDepth?2:0)|(this._reverseDepth?4:0),g=this._projectedDepth?this._getProjectedDepthSpan(Math.max(1,2*e*u/this._outWidth-1),Math.max(1,2*t*u/this._outHeight-1)):null;this._uniforms.updateFloat4(`misc`,u,this.minPixelSize,p,h),this._uniforms.updateFloat4(`pixelMap`,this._outWidth/u,this._outHeight/u,d,f),this._projection&&this._inverseProjection&&(this._uniforms.updateMatrix(`projection`,this._projection),this._uniforms.updateMatrix(`inverseProjection`,this._inverseProjection)),this._uniforms.updateFloat4(`projectedDepth`,g?.[0]??0,g?.[1]??1,m,0),this._uniforms.update(),this._resolveParams.updateFloat2(`resolution`,e,t),this._resolveParams.updateFloat2(`outResolution`,this._outWidth,this._outHeight),this._resolveParams.updateFloat2(`depthNorm`,g?.[0]??this._viewZMin,g?.[1]??this._viewZMax),this._resolveParams.updateFloat2(`colorMask`,p,m),this._resolveParams.updateFloat4(`upsample`,u,this._jitterX,this._jitterY,this._accumGeneration),this._resolveParams.updateFloat4(`misc2`,Math.max(1,Math.min(65535,Math.floor(this.maxAccumFrames))),+!!l,+!!this._reverseDepth,+!!this._projectedDepth);let _=this.rightHandedSystem?-1:1;this._resolveParams.updateFloat4(`projZ`,this._projZ[0]*_,this._projZ[1]*_,this._projZ[2],this._projZ[3]),this._inverseProjection&&this._resolveParams.updateMatrix(`inverseProjection`,this._inverseProjection),this._resolveParams.updateFloat4(`occlusion`,+!!this.occlusionCulling,0,0,0),this._resolveParams.update();let v=Math.ceil(this._gaussianCount/yt);if(this._partUseFrames[this._partSlot]=this._engine.frameId,this._preprocessCs.dispatch(Math.min(v,H),Math.ceil(v/H),1),this._scanBlocksCs.dispatch(Math.min(this._numBlocks,H),Math.ceil(this._numBlocks/H),1),this._scanSumsCs.dispatch(1,1,1),this._scanAddCs.dispatch(Math.min(v,H),Math.ceil(v/H),1),this._partitionCs.dispatch(Math.ceil(65537/yt),1,1),this._splatCs.dispatchIndirect(this._indirectArgs),this._resolveCs.dispatch(Math.ceil(e/8),Math.ceil(t/8),1),this.occlusionCulling)for(let e=1;e<this._hiZLevels.length;e++){let t=this._hiZLevels[e],n=this._hiZBuildParams[e-1];n!==this._boundHiZParams&&(this._hiZBuildCs.setUniformBuffer(`params`,n),this._boundHiZParams=n),this._hiZBuildCs.dispatch(Math.ceil(t.w/8),Math.ceil(t.h/8),1)}return this._frameIndex++,!0}_disposeGaussianBuffers(){this._means?.dispose(),this._colorOpacity?.dispose(),this._cov3d?.dispose(),this._sh?.dispose(),this._weights?.dispose(),this._gsData?.dispose(),this._cdf?.dispose(),this._blockSums?.dispose(),this._means=null,this._colorOpacity=null,this._cov3d=null,this._sh=null,this._weights=null,this._gsData=null,this._cdf=null,this._blockSums=null,this._gaussianCount=0,this._numBlocks=0}dispose(){this._disposeGaussianBuffers(),this._imageBuffer?.dispose(),this._accumBuffer?.dispose(),this._accumDepth?.dispose(),this._accumCount?.dispose(),this._accumDepth=null,this._imageBuffer=null,this._accumBuffer=null,this._accumCount=null,this._hiZ?.dispose(),this._hiZ=null,this._hiZLevels=[];for(let e of this._hiZBuildParams)e.dispose();this._hiZBuildParams=[],this._boundHiZParams=null,this._disposePartBuffers(),this._partCount=0,this._pointCount.dispose(),this._indirectArgs.dispose(),this._partition.dispose(),this._uniforms.dispose(),this._resolveParams.dispose(),this._width=0,this._height=0,this._outWidth=0,this._outHeight=0}},Tt=class extends B{constructor(e,t){super(e,t,{vertex:`gaussianPointSplattingBlit`,fragment:`gaussianPointSplattingBlit`},{attributes:[`position`],uniforms:[`resolution`,`projZ`,`inverseProjection`,`useInverseProjection`,`logarithmicDepthConstant`],storageBuffers:[`accumBuffer`,`accumDepth`],shaderLanguage:1,needAlphaBlending:!0}),this._resolution=new u,this._projZ=new y,this.backFaceCulling=!1,this.alphaMode=7,this.setFloat(`logarithmicDepthConstant`,0),this.setFloat(`useInverseProjection`,0)}setAccumBuffer(e){this.setStorageBuffer(`accumBuffer`,e)}setAccumDepthBuffer(e){this.setStorageBuffer(`accumDepth`,e)}setResolution(e,t){this.setVector2(`resolution`,this._resolution.set(e,t))}setProjectionZ(e,t,n,r){this.setVector4(`projZ`,this._projZ.set(e,t,n,r)),this.setFloat(`useInverseProjection`,0)}setInverseProjection(e){this.setMatrix(`inverseProjection`,e),this.setFloat(`useInverseProjection`,1)}setLogarithmicDepthConstant(e){this.setFloat(`logarithmicDepthConstant`,e)}},Et=class extends B{constructor(e,t){super(e,t,{vertex:`gaussianPointSplattingBlit`,fragment:`gaussianPointSplattingDepthBlit`},{attributes:[`position`],uniforms:[`resolution`,`depthValues`,`projZ`,`inverseProjection`,`useInverseProjection`,`reverseDepth`],storageBuffers:[`accumBuffer`,`accumDepth`],shaderLanguage:1,needAlphaBlending:!1}),this._resolution=new u,this._projZ=new y,this._depthValues=new u,this.backFaceCulling=!1,this.alphaMode=0,this.forceDepthWrite=!0,this.setFloat(`useInverseProjection`,0)}setAccumBuffer(e){this.setStorageBuffer(`accumBuffer`,e)}setAccumDepthBuffer(e){this.setStorageBuffer(`accumDepth`,e)}setResolution(e,t){this.setVector2(`resolution`,this._resolution.set(e,t))}setProjectionZ(e,t,n,r){this.setVector4(`projZ`,this._projZ.set(e,t,n,r)),this.setFloat(`useInverseProjection`,0)}setInverseProjection(e){this.setMatrix(`inverseProjection`,e),this.setFloat(`useInverseProjection`,1)}setDepthValues(e,t){this.setVector2(`depthValues`,this._depthValues.set(e,t))}setReverseDepth(e){this.setFloat(`reverseDepth`,+!!e)}},Dt=class extends j{constructor(){super(...arguments),this.GS_DBG_ENABLED=!1,this.GS_DBG_CLIP=0,this.GS_DBG_CULL_OPACITY=0,this.GS_DBG_CULL_SIZE=0,this.GS_DBG_OPACITY_SCALE=0,this.GS_DBG_OPACITY_SATURATE=0,this.GS_DBG_SH_DC=1,this.GS_DBG_SH_ORDER1=1,this.GS_DBG_SH_ORDER2=1,this.GS_DBG_SH_ORDER3=1,this.GS_DBG_SH_ORDER4=1}},Ot=10,U=class extends M{constructor(e){super(e,`GaussianSplattingDebug`,200,new Dt,!0,!0),this._clippingBox=null,this._opacityCulling=null,this._sizeCulling=null,this._opacityScale=1,this._opacitySaturate=!1,this._shDc=!0,this._shOrder1=!0,this._shOrder2=!0,this._shOrder3=!0,this._shOrder4=!0,this._partCount=0,this._partClippingBoxes=[],this._partOpacityCullings=[],this._partSizeCullings=[],this._partOpacityScales=[],this._partOpacitySaturates=[],this._partShDcs=[],this._partShOrder1s=[],this._partShOrder2s=[],this._partShOrder3s=[],this._partShOrder4s=[],this._dbgPartDataTexture=null,this._partOpacityRangeScales=[],this._textureDirty=!1,this._maxPartCount=0,this._resolvedPartData=null,this._mutableValuesSnapshot=null,this._partArrays=[this._partClippingBoxes,this._partOpacityCullings,this._partSizeCullings,this._partOpacityScales,this._partOpacitySaturates,this._partShDcs,this._partShOrder1s,this._partShOrder2s,this._partShOrder3s,this._partShOrder4s]}get isDebugActive(){return this._isAnyFeatureActive()}getResolvedPartData(e,t,n){this._maxPartCount||=ne(t),this._syncPartOpacityRangeScales(n??null,e);let r=this._refreshMutableValuesSnapshot(e);return(!this._resolvedPartData||this._resolvedPartData.partCount!==e||r)&&(this._resolvedPartData={partCount:e,data:this._buildTextureData(e),maxPartCount:this._maxPartCount}),this._resolvedPartData}_refreshMutableValuesSnapshot(e){let t=e+1,n=this._mutableValuesSnapshot,r=!1;n&&n.length===t*Ot||(n=new Float64Array(t*Ot),this._mutableValuesSnapshot=n,r=!0);for(let i=0;i<t;i++){let t=i*Ot,a=i<e?this._partClippingBoxes[i]??this._clippingBox:this._clippingBox;this._diffMutableValue(n,t,a?a.min.x:0)&&(r=!0),this._diffMutableValue(n,t+1,a?a.min.y:0)&&(r=!0),this._diffMutableValue(n,t+2,a?a.min.z:0)&&(r=!0),this._diffMutableValue(n,t+3,a?a.max.x:0)&&(r=!0),this._diffMutableValue(n,t+4,a?a.max.y:0)&&(r=!0),this._diffMutableValue(n,t+5,a?a.max.z:0)&&(r=!0);let o=i<e?this._partOpacityCullings[i]??this._opacityCulling:this._opacityCulling;this._diffMutableValue(n,t+6,o?o.min:0)&&(r=!0),this._diffMutableValue(n,t+7,o?o.max:0)&&(r=!0);let s=i<e?this._partSizeCullings[i]??this._sizeCulling:this._sizeCulling;this._diffMutableValue(n,t+8,s?s.min:0)&&(r=!0),this._diffMutableValue(n,t+9,s?s.max:0)&&(r=!0)}return r}_diffMutableValue(e,t,n){return e[t]!==n&&(e[t]=n,!0)}_isAnyFeatureActive(){return this._clippingBox!==null||this._opacityCulling!==null||this._sizeCulling!==null||this._opacityScale!==1||this._opacitySaturate||!this._shDc||!this._shOrder1||!this._shOrder2||!this._shOrder3||!this._shOrder4||this._partClippingBoxes.some(e=>e!==null)||this._partOpacityCullings.some(e=>e!==null)||this._partSizeCullings.some(e=>e!==null)||this._partOpacityScales.some(e=>e!==null)||this._partOpacitySaturates.some(e=>e!==null)||this._partShDcs.some(e=>e!==null)||this._partShOrder1s.some(e=>e!==null)||this._partShOrder2s.some(e=>e!==null)||this._partShOrder3s.some(e=>e!==null)||this._partShOrder4s.some(e=>e!==null)}_markDirty(){this.markAllDefinesAsDirty(),this._textureDirty=!0,this._resolvedPartData=null}get partCount(){return this._partCount}set partCount(e){this._partCount!==e&&(this._partCount=e,this._markDirty())}setPartOptions(e,t){this._partCount===0?l.Error(`GaussianSplattingDebugMaterialPlugin.setPartOptions: called on a non-compound mesh. partCount is 0.`):(t.clippingBox!==void 0&&(this._partClippingBoxes[e]=t.clippingBox),t.opacityCulling!==void 0&&(this._partOpacityCullings[e]=t.opacityCulling),t.sizeCulling!==void 0&&(this._partSizeCullings[e]=t.sizeCulling),t.opacityScale!==void 0&&(this._partOpacityScales[e]=t.opacityScale),t.opacitySaturate!==void 0&&(this._partOpacitySaturates[e]=t.opacitySaturate),t.shDc!==void 0&&(this._partShDcs[e]=t.shDc),t.shOrder1!==void 0&&(this._partShOrder1s[e]=t.shOrder1),t.shOrder2!==void 0&&(this._partShOrder2s[e]=t.shOrder2),t.shOrder3!==void 0&&(this._partShOrder3s[e]=t.shOrder3),t.shOrder4!==void 0&&(this._partShOrder4s[e]=t.shOrder4),this._markDirty())}clearPartOptions(e){this._partClippingBoxes[e]=null,this._partOpacityCullings[e]=null,this._partSizeCullings[e]=null,this._partOpacityScales[e]=null,this._partOpacitySaturates[e]=null,this._partShDcs[e]=null,this._partShOrder1s[e]=null,this._partShOrder2s[e]=null,this._partShOrder3s[e]=null,this._partShOrder4s[e]=null,this._markDirty()}shiftPartOptions(e){for(let t of this._partArrays)e<t.length&&t.splice(e,1);this._markDirty()}get clippingBox(){return this._clippingBox}set clippingBox(e){this._clippingBox=e,this._markDirty()}get opacityCulling(){return this._opacityCulling}set opacityCulling(e){this._opacityCulling=e,this._markDirty()}get sizeCulling(){return this._sizeCulling}set sizeCulling(e){this._sizeCulling=e,this._markDirty()}get opacityScale(){return this._opacityScale}set opacityScale(e){this._opacityScale=e,this._markDirty()}get opacitySaturate(){return this._opacitySaturate}set opacitySaturate(e){this._opacitySaturate=e,this._markDirty()}get shDc(){return this._shDc}set shDc(e){this._shDc=e,this._markDirty()}get shOrder1(){return this._shOrder1}set shOrder1(e){this._shOrder1=e,this._markDirty()}get shOrder2(){return this._shOrder2}set shOrder2(e){this._shOrder2=e,this._markDirty()}get shOrder3(){return this._shOrder3}set shOrder3(e){this._shOrder3=e,this._markDirty()}get shOrder4(){return this._shOrder4}set shOrder4(e){this._shOrder4=e,this._markDirty()}getSamplers(e){e.push(`dbgPartData`)}getClassName(){return`GaussianSplattingDebugMaterialPlugin`}isCompatible(e){switch(e){case 0:case 1:return!0;default:return!1}}isReadyForSubMesh(e,t,n,r){return!0}prepareDefines(e){e.GS_DBG_ENABLED=this._isAnyFeatureActive(),e.GS_DBG_CLIP=this._clippingBox!==null||this._partClippingBoxes.some(e=>e!==null)?1:0,e.GS_DBG_CULL_OPACITY=this._opacityCulling!==null||this._partOpacityCullings.some(e=>e!==null)?1:0,e.GS_DBG_CULL_SIZE=this._sizeCulling!==null||this._partSizeCullings.some(e=>e!==null)?1:0,e.GS_DBG_OPACITY_SCALE=this._opacityScale!==1||this._partOpacityScales.some(e=>e!==null)?1:0,e.GS_DBG_OPACITY_SATURATE=this._opacitySaturate||this._partOpacitySaturates.some(e=>e!==null)?1:0,e.GS_DBG_SH_DC=!this._shDc||this._partShDcs.some(e=>e!==null)?0:1,e.GS_DBG_SH_ORDER1=!this._shOrder1||this._partShOrder1s.some(e=>e!==null)?0:1,e.GS_DBG_SH_ORDER2=!this._shOrder2||this._partShOrder2s.some(e=>e!==null)?0:1,e.GS_DBG_SH_ORDER3=!this._shOrder3||this._partShOrder3s.some(e=>e!==null)?0:1,e.GS_DBG_SH_ORDER4=!this._shOrder4||this._partShOrder4s.some(e=>e!==null)?0:1}getCustomCode(e,t=0){return t===1?this._getCustomCodeWGSL(e):this._getCustomCodeGLSL(e)}_getCustomCodeGLSL(e){return e===`vertex`?{CUSTOM_VERTEX_DEFINITIONS:`
#if defined(GS_DBG_ENABLED) && GS_DBG_CLIP == 1 && !defined(IS_COMPOUND)
uniform vec3 dbgClipMin;
uniform vec3 dbgClipMax;
#endif
#if defined(GS_DBG_ENABLED) && GS_DBG_CULL_OPACITY == 1 && !defined(IS_COMPOUND)
uniform float dbgMinOpacity;
uniform float dbgMaxOpacity;
 uniform float dbgSplatOpacityScale;
#endif
#if defined(GS_DBG_ENABLED) && GS_DBG_CULL_SIZE == 1 && !defined(IS_COMPOUND)
uniform float dbgMinSize;
uniform float dbgMaxSize;
#endif
#if defined(GS_DBG_ENABLED) && GS_DBG_OPACITY_SCALE == 1 && !defined(IS_COMPOUND)
uniform float dbgOpacityScale;
#endif
#if defined(GS_DBG_ENABLED) && IS_COMPOUND
uniform sampler2D dbgPartData;
${F(0)}
#endif
`,CUSTOM_VERTEX_UPDATE:`
#if defined(GS_DBG_ENABLED) && GS_DBG_CLIP == 1 && !defined(IS_COMPOUND)
    if (worldPos.x < dbgClipMin.x || worldPos.x > dbgClipMax.x ||
        worldPos.y < dbgClipMin.y || worldPos.y > dbgClipMax.y ||
        worldPos.z < dbgClipMin.z || worldPos.z > dbgClipMax.z) {
        scale = vec2(0.0);
    }
#endif
#if defined(GS_DBG_ENABLED) && GS_DBG_CULL_OPACITY == 1 && !defined(IS_COMPOUND)
    if (splat.color.w * dbgSplatOpacityScale < dbgMinOpacity || splat.color.w * dbgSplatOpacityScale > dbgMaxOpacity) {
        scale = vec2(0.0);
    }
#endif
#if defined(GS_DBG_ENABLED) && GS_DBG_CULL_SIZE == 1 && !defined(IS_COMPOUND)
    {
        float _d0 = splat.covA.x; float _d1 = splat.covA.y; float _d2 = splat.covA.z;
        float _d3 = splat.covA.w; float _d4 = splat.covB.x; float _d5 = splat.covB.y;
        float _det = _d0*(_d3*_d5 - _d4*_d4) - _d1*(_d1*_d5 - _d4*_d2) + _d2*(_d1*_d4 - _d3*_d2);
        float _sz = pow(abs(_det), 1.0/6.0);
        if (_sz < dbgMinSize || _sz > dbgMaxSize) {
            scale = vec2(0.0);
        }
    }
#endif
#if defined(GS_DBG_ENABLED) && GS_DBG_OPACITY_SCALE == 1 && !defined(IS_COMPOUND)
    vColor.w *= dbgOpacityScale;
#endif
#if defined(GS_DBG_ENABLED) && IS_COMPOUND
    {
        int _pIdx = int(splat.partIndex);
        vPartIndex = float(splat.partIndex);
        vec4 _row0 = texelFetch(dbgPartData, ivec2(_pIdx, 0), 0);
        vec4 _row1 = texelFetch(dbgPartData, ivec2(_pIdx, 1), 0);
        vec4 _row2 = texelFetch(dbgPartData, ivec2(_pIdx, 2), 0);
        vec3 _clipMin = _row0.xyz;
        vec3 _clipMax = vec3(_row0.w, _row1.xy);
        float _minOp = _row1.z;
        float _maxOp = _row1.w;
        float _minSz = _row2.x;
        float _maxSz = _row2.y;
        float _opSc  = _row2.z;
        #if GS_DBG_CLIP == 1
        if (worldPos.x < _clipMin.x || worldPos.x > _clipMax.x ||
            worldPos.y < _clipMin.y || worldPos.y > _clipMax.y ||
            worldPos.z < _clipMin.z || worldPos.z > _clipMax.z) {
            scale = vec2(0.0);
        }
        #endif
        #if GS_DBG_CULL_OPACITY == 1
        if (splat.color.w < _minOp || splat.color.w > _maxOp) {
            scale = vec2(0.0);
        }
        #endif
        #if GS_DBG_CULL_SIZE == 1
        {
            float _d0 = splat.covA.x; float _d1 = splat.covA.y; float _d2 = splat.covA.z;
            float _d3 = splat.covA.w; float _d4 = splat.covB.x; float _d5 = splat.covB.y;
            float _det = _d0*(_d3*_d5 - _d4*_d4) - _d1*(_d1*_d5 - _d4*_d2) + _d2*(_d1*_d4 - _d3*_d2);
            float _sz = pow(abs(_det), 1.0/6.0);
            if (_sz < _minSz || _sz > _maxSz) {
                scale = vec2(0.0);
            }
        }
        #endif
        #if GS_DBG_OPACITY_SCALE == 1
        vColor.w *= _opSc;
        #endif
    }
#endif
`}:e===`fragment`?{CUSTOM_FRAGMENT_DEFINITIONS:`
#if defined(GS_DBG_ENABLED) && IS_COMPOUND
uniform sampler2D dbgPartData;
${F(0)}
#endif
`,CUSTOM_FRAGMENT_BEFORE_FRAGCOLOR:`
#if defined(GS_DBG_ENABLED) && IS_COMPOUND
    if (texelFetch(dbgPartData, ivec2(int(vPartIndex + 0.5), 2), 0).w > 0.5) { finalColor.a = min(vColor.a, 1.0); }
#elif defined(GS_DBG_ENABLED) && GS_DBG_OPACITY_SATURATE == 1
    finalColor.a = min(vColor.a, 1.0);
#endif
`}:null}_getCustomCodeWGSL(e){return e===`vertex`?{CUSTOM_VERTEX_DEFINITIONS:`
#if defined(GS_DBG_ENABLED) && GS_DBG_CLIP == 1 && !defined(IS_COMPOUND)
uniform dbgClipMin: vec3f;
uniform dbgClipMax: vec3f;
#endif
#if defined(GS_DBG_ENABLED) && GS_DBG_CULL_OPACITY == 1 && !defined(IS_COMPOUND)
uniform dbgMinOpacity: f32;
uniform dbgMaxOpacity: f32;
 uniform dbgSplatOpacityScale: f32;
#endif
#if defined(GS_DBG_ENABLED) && GS_DBG_CULL_SIZE == 1 && !defined(IS_COMPOUND)
uniform dbgMinSize: f32;
uniform dbgMaxSize: f32;
#endif
#if defined(GS_DBG_ENABLED) && GS_DBG_OPACITY_SCALE == 1 && !defined(IS_COMPOUND)
uniform dbgOpacityScale: f32;
#endif
#if defined(GS_DBG_ENABLED) && IS_COMPOUND
var dbgPartData: texture_2d<f32>;
${F(1)}
#endif
`,CUSTOM_VERTEX_UPDATE:`
#if defined(GS_DBG_ENABLED) && GS_DBG_CLIP == 1 && !defined(IS_COMPOUND)
    if (worldPos.x < uniforms.dbgClipMin.x || worldPos.x > uniforms.dbgClipMax.x ||
        worldPos.y < uniforms.dbgClipMin.y || worldPos.y > uniforms.dbgClipMax.y ||
        worldPos.z < uniforms.dbgClipMin.z || worldPos.z > uniforms.dbgClipMax.z) {
        scale = vec2f(0.0);
    }
#endif
#if defined(GS_DBG_ENABLED) && GS_DBG_CULL_OPACITY == 1 && !defined(IS_COMPOUND)
    if (splat.color.w * uniforms.dbgSplatOpacityScale < uniforms.dbgMinOpacity || splat.color.w * uniforms.dbgSplatOpacityScale > uniforms.dbgMaxOpacity) {
        scale = vec2f(0.0);
    }
#endif
#if defined(GS_DBG_ENABLED) && GS_DBG_CULL_SIZE == 1 && !defined(IS_COMPOUND)
    {
        let _d0 = splat.covA.x; let _d1 = splat.covA.y; let _d2 = splat.covA.z;
        let _d3 = splat.covA.w; let _d4 = splat.covB.x; let _d5 = splat.covB.y;
        let _det = _d0*(_d3*_d5 - _d4*_d4) - _d1*(_d1*_d5 - _d4*_d2) + _d2*(_d1*_d4 - _d3*_d2);
        let _sz = pow(abs(_det), 1.0/6.0);
        if (_sz < uniforms.dbgMinSize || _sz > uniforms.dbgMaxSize) {
            scale = vec2f(0.0);
        }
    }
#endif
#if defined(GS_DBG_ENABLED) && GS_DBG_OPACITY_SCALE == 1 && !defined(IS_COMPOUND)
    vertexOutputs.vColor.w *= uniforms.dbgOpacityScale;
#endif
#if defined(GS_DBG_ENABLED) && IS_COMPOUND
    {
        let _pIdx = i32(splat.partIndex);
        vertexOutputs.vPartIndex = f32(splat.partIndex);
        let _row0 = textureLoad(dbgPartData, vec2i(_pIdx, 0), 0);
        let _row1 = textureLoad(dbgPartData, vec2i(_pIdx, 1), 0);
        let _row2 = textureLoad(dbgPartData, vec2i(_pIdx, 2), 0);
        let _clipMin = _row0.xyz;
        let _clipMax = vec3f(_row0.w, _row1.xy);
        let _minOp = _row1.z;
        let _maxOp = _row1.w;
        let _minSz = _row2.x;
        let _maxSz = _row2.y;
        let _opSc  = _row2.z;
        #if GS_DBG_CLIP == 1
        if (worldPos.x < _clipMin.x || worldPos.x > _clipMax.x ||
            worldPos.y < _clipMin.y || worldPos.y > _clipMax.y ||
            worldPos.z < _clipMin.z || worldPos.z > _clipMax.z) {
            scale = vec2f(0.0);
        }
        #endif
        #if GS_DBG_CULL_OPACITY == 1
        if (splat.color.w < _minOp || splat.color.w > _maxOp) {
            scale = vec2f(0.0);
        }
        #endif
        #if GS_DBG_CULL_SIZE == 1
        {
            let _d0 = splat.covA.x; let _d1 = splat.covA.y; let _d2 = splat.covA.z;
            let _d3 = splat.covA.w; let _d4 = splat.covB.x; let _d5 = splat.covB.y;
            let _det = _d0*(_d3*_d5 - _d4*_d4) - _d1*(_d1*_d5 - _d4*_d2) + _d2*(_d1*_d4 - _d3*_d2);
            let _sz = pow(abs(_det), 1.0/6.0);
            if (_sz < _minSz || _sz > _maxSz) {
                scale = vec2f(0.0);
            }
        }
        #endif
        #if GS_DBG_OPACITY_SCALE == 1
        vertexOutputs.vColor.w *= _opSc;
        #endif
    }
#endif
`}:e===`fragment`?{CUSTOM_FRAGMENT_DEFINITIONS:`
#if defined(GS_DBG_ENABLED) && IS_COMPOUND
var dbgPartData: texture_2d<f32>;
${F(1)}
#endif
`,CUSTOM_FRAGMENT_BEFORE_FRAGCOLOR:`
#if defined(GS_DBG_ENABLED) && IS_COMPOUND
    if (textureLoad(dbgPartData, vec2i(i32(fragmentInputs.vPartIndex + 0.5), 2), 0).w > 0.5) {
        let _gsdbgA: f32 = -dot(fragmentInputs.vPosition, fragmentInputs.vPosition);
        if (_gsdbgA > -4.0) { finalColor.a = min(fragmentInputs.vColor.a, 1.0); }
    }
#elif defined(GS_DBG_ENABLED) && GS_DBG_OPACITY_SATURATE == 1
    {
        let _gsdbgA: f32 = -dot(fragmentInputs.vPosition, fragmentInputs.vPosition);
        if (_gsdbgA > -4.0) {
            finalColor.a = min(fragmentInputs.vColor.a, 1.0);
        }
    }
#endif
`}:null}getUniforms(){return{externalUniforms:[`dbgClipMin`,`dbgClipMax`,`dbgMinOpacity`,`dbgMaxOpacity`,`dbgMinSize`,`dbgMaxSize`,`dbgOpacityScale`,`dbgSplatOpacityScale`]}}_syncPartOpacityRangeScales(e,t){let n=this._partOpacityRangeScales,r=!1;n.length!==t&&(n.length=t,r=!0);for(let i=0;i<t;i++){let t=!!(this._partOpacityCullings[i]??this._opacityCulling),a=e&&t?e.isCompound?e.getPartOpacityScale(i):e.opacityScale:1;n[i]!==a&&(n[i]=a,r=!0)}return r&&(this._textureDirty=!0,this._resolvedPartData=null),r}_buildTextureData(e){let t=this._maxPartCount,n=new Float32Array(t*5*4);for(let r=0;r<t;r++){let i=r*4,a=(t+r)*4,o=(t*2+r)*4,s=(t*3+r)*4,c=(t*4+r)*4,l=r<e?this._partClippingBoxes[r]??this._clippingBox:this._clippingBox;l?(n[i]=l.min.x,n[i+1]=l.min.y,n[i+2]=l.min.z,n[i+3]=l.max.x,n[a]=l.max.y,n[a+1]=l.max.z):(n[i]=-1e9,n[i+1]=-1e9,n[i+2]=-1e9,n[i+3]=1e9,n[a]=1e9,n[a+1]=1e9);let u=r<e?this._partOpacityCullings[r]??this._opacityCulling:this._opacityCulling,d=r<e?this._partOpacityRangeScales[r]??1:1;u?d>0?(n[a+2]=u.min/d,n[a+3]=u.max/d):u.min<=0&&u.max>=0?(n[a+2]=-1e9,n[a+3]=1e9):(n[a+2]=1e9,n[a+3]=-1e9):(n[a+2]=-1e9,n[a+3]=1e9);let f=r<e?this._partSizeCullings[r]??this._sizeCulling:this._sizeCulling;n[o]=f?f.min:0,n[o+1]=f?f.max:1e9,n[o+2]=r<e?this._partOpacityScales[r]??this._opacityScale:this._opacityScale;let p=r<e?this._partOpacitySaturates[r]??this._opacitySaturate:this._opacitySaturate;n[o+3]=+!!p,n[s]=(r<e?this._partShDcs[r]??this._shDc:this._shDc)?1:0,n[s+1]=(r<e?this._partShOrder1s[r]??this._shOrder1:this._shOrder1)?1:0,n[s+2]=(r<e?this._partShOrder2s[r]??this._shOrder2:this._shOrder2)?1:0,n[s+3]=(r<e?this._partShOrder3s[r]??this._shOrder3:this._shOrder3)?1:0,n[c]=(r<e?this._partShOrder4s[r]??this._shOrder4:this._shOrder4)?1:0}return n}_updateOrCreateTexture(e){this._maxPartCount||=ne(e.getEngine());let t=this._buildTextureData(this._partCount);this._dbgPartDataTexture?this._dbgPartDataTexture.update(t):this._dbgPartDataTexture=i.CreateRGBATexture(t,this._maxPartCount,5,e,!1,!1,1,1),this._textureDirty=!1}bindForSubMesh(e,t,n,r){let i=r.effect;if(!i)return;let a=r.getMesh(),o=a.material?._sourceMesh??a.reservedDataStore?._gaussianSplattingSourceMesh;this._partCount>0&&this._isAnyFeatureActive()?(o&&this._syncPartOpacityRangeScales(o,this._partCount)&&(this._textureDirty=!0),(this._textureDirty||!this._dbgPartDataTexture)&&this._updateOrCreateTexture(t),this._dbgPartDataTexture&&i.setTexture(`dbgPartData`,this._dbgPartDataTexture)):this._partCount===0&&(this._clippingBox&&(i.setVector3(`dbgClipMin`,this._clippingBox.min),i.setVector3(`dbgClipMax`,this._clippingBox.max)),this._opacityCulling&&(i.setFloat(`dbgSplatOpacityScale`,o?.opacityScale??1),i.setFloat(`dbgMinOpacity`,this._opacityCulling.min),i.setFloat(`dbgMaxOpacity`,this._opacityCulling.max)),this._sizeCulling&&(i.setFloat(`dbgMinSize`,this._sizeCulling.min),i.setFloat(`dbgMaxSize`,this._sizeCulling.max)),this._opacityScale!==1&&i.setFloat(`dbgOpacityScale`,this._opacityScale))}dispose(e){this._dbgPartDataTexture?.dispose(),this._dbgPartDataTexture=null}},kt=(()=>{var e;let t=M,n=[],r;return e=class extends t{get isEnabled(){return this._isEnabled}set isEnabled(e){this._isEnabled!==e&&(this._isEnabled=e,this._onIsEnabledChanged())}_onIsEnabledChanged(){}constructor(e,t,r){super(e,`GaussianSplatSolidColor`,200),this._partColors=o(this,n),this._isEnabled=!0,this._partColorArray=[],this._partColors=t,this._maxPartCount=r??ne(e.getScene().getEngine()),this._enable(!0)}updatePartColors(e){this._partColors=e}getClassName(){return`GaussianSplattingSolidColorMaterialPlugin`}isCompatible(e){switch(e){case 0:case 1:return!0;default:return!1}}isReadyForSubMesh(e,t,n,r){return!0}getCustomCode(e,t=0){let n=this._maxPartCount;return t===1?this._getCustomCodeWGSL(e,n):this._getCustomCodeGLSL(e,n)}_getCustomCodeGLSL(e,t){return e===`vertex`?{CUSTOM_VERTEX_DEFINITIONS:F(0),CUSTOM_VERTEX_UPDATE:`
#if IS_COMPOUND
    vPartIndex = float(splat.partIndex);
#else
    vPartIndex = 0.0;
#endif
                `}:e===`fragment`?{CUSTOM_FRAGMENT_DEFINITIONS:`
${F(0)}
uniform float solidColorEnabled;
uniform vec3 partColors[${t}];
                `,CUSTOM_FRAGMENT_BEFORE_FRAGCOLOR:`
if (solidColorEnabled > 0.5) {
    int partIdx = int(vPartIndex + 0.5);
    finalColor = vec4(partColors[partIdx], finalColor.w);
}
                `}:null}_getCustomCodeWGSL(e,t){return e===`vertex`?{CUSTOM_VERTEX_DEFINITIONS:F(1),CUSTOM_VERTEX_UPDATE:`
#if IS_COMPOUND
    vertexOutputs.vPartIndex = f32(splat.partIndex);
#else
    vertexOutputs.vPartIndex = 0.0;
#endif
                `}:e===`fragment`?{CUSTOM_FRAGMENT_DEFINITIONS:`
${F(1)}
uniform solidColorEnabled: f32;
uniform partColors: array<vec3f, ${t}>;
                `,CUSTOM_FRAGMENT_BEFORE_FRAGCOLOR:`
if (uniforms.solidColorEnabled > 0.5) {
    var partIdx: i32 = i32(fragmentInputs.vPartIndex + 0.5);
    finalColor = vec4f(uniforms.partColors[partIdx], finalColor.w);
}
                `}:null}getUniforms(){return{externalUniforms:[`partColors`,`solidColorEnabled`]}}bindForSubMesh(e,t,n,r){let i=r.effect;if(!i)return;i.setFloat(`solidColorEnabled`,+!!this._isEnabled);let a=this._partColorArray;a.length=0;for(let e=0;e<this._maxPartCount;e++){let t=this._partColors[e];t?a.push(t.r,t.g,t.b):a.push(0,0,0)}i.setArray3(`partColors`,a)}},(()=>{let i=typeof Symbol==`function`&&Symbol.metadata?Object.create(t[Symbol.metadata]??null):void 0;r=[T()],x(e,null,r,{kind:`getter`,name:`isEnabled`,static:!1,private:!1,access:{has:e=>`isEnabled`in e,get:e=>e.isEnabled},metadata:i},null,n),i&&Object.defineProperty(e,Symbol.metadata,{enumerable:!0,configurable:!0,writable:!0,value:i})})(),e})(),At=(()=>{var e;let t=M,n=[],r,i;return e=class extends t{get isEnabled(){return this._isEnabled}set isEnabled(e){this._isEnabled=e}get sizeScale(){return this._sizeScale}set sizeScale(e){if(!Number.isFinite(e)||e<=0)throw RangeError(`sizeScale must be a positive finite number of pixels.`);this._sizeScale=e}constructor(e){super(e,`GaussianSplattingSize`,210),this._isEnabled=(o(this,n),!0),this._sizeScale=16,this._enable(!0)}getClassName(){return`GaussianSplattingSizeMaterialPlugin`}isCompatible(e){return e===0||e===1}getCustomCode(e,t=0){let n=t===1;return e===`vertex`?{CUSTOM_VERTEX_DEFINITIONS:n?`varying vSplatSizeBrightness: f32;
uniform splatSizeScale: f32;`:`varying float vSplatSizeBrightness;
uniform float splatSizeScale;`,CUSTOM_VERTEX_UPDATE:n?`vertexOutputs.vSplatSizeBrightness = 0.0;`:`vSplatSizeBrightness = 0.0;`,CUSTOM_GAUSSIAN_SPLAT_PROJECTED_SIZE:n?`vertexOutputs.vSplatSizeBrightness = uniforms.splatSizeScale / (uniforms.splatSizeScale + 2.0 * max(length(majorAxis * scale), length(minorAxis * scale)));`:`vSplatSizeBrightness = splatSizeScale / (splatSizeScale + 2.0 * max(length(majorAxis * scale), length(minorAxis * scale)));`}:e===`fragment`?{CUSTOM_FRAGMENT_DEFINITIONS:n?`varying vSplatSizeBrightness: f32;
uniform splatSizeEnabled: f32;`:`varying float vSplatSizeBrightness;
uniform float splatSizeEnabled;`,CUSTOM_FRAGMENT_BEFORE_FRAGCOLOR:n?`if (uniforms.splatSizeEnabled > 0.5) { finalColor = vec4f(vec3f(fragmentInputs.vSplatSizeBrightness), finalColor.a); }`:`if (splatSizeEnabled > 0.5) { finalColor = vec4(vec3(vSplatSizeBrightness), finalColor.a); }`}:null}getUniforms(){return{externalUniforms:[`splatSizeScale`,`splatSizeEnabled`]}}bindForSubMesh(e,t,n,r){r.effect?.setFloat(`splatSizeScale`,this._sizeScale),r.effect?.setFloat(`splatSizeEnabled`,+!!this._isEnabled)}},(()=>{let a=typeof Symbol==`function`&&Symbol.metadata?Object.create(t[Symbol.metadata]??null):void 0;r=[T()],i=[T()],x(e,null,r,{kind:`getter`,name:`isEnabled`,static:!1,private:!1,access:{has:e=>`isEnabled`in e,get:e=>e.isEnabled},metadata:a},null,n),x(e,null,i,{kind:`getter`,name:`sizeScale`,static:!1,private:!1,access:{has:e=>`sizeScale`in e,get:e=>e.sizeScale},metadata:a},null,n),a&&Object.defineProperty(e,Symbol.metadata,{enumerable:!0,configurable:!0,writable:!0,value:a})})(),e})(),jt=(()=>{var e;let t=M,n=[],r,i;return e=class extends t{get isEnabled(){return this._isEnabled}set isEnabled(e){e!==this._isEnabled&&(this._isEnabled=e,e&&(this._originalAlphaMode=this._material.alphaMode,this._originalDisableDepthWrite=this._material.disableDepthWrite,this._originalForceDepthWrite=this._material.forceDepthWrite),this._applyBlendState())}get intensity(){return this._intensity}set intensity(e){if(!Number.isFinite(e)||e<=0)throw RangeError(`intensity must be a positive finite number.`);this._intensity=e}constructor(e){super(e,`GaussianSplattingOverdraw`,220),this._isEnabled=(o(this,n),!0),this._intensity=1/256,this._originalAlphaMode=e.alphaMode,this._originalDisableDepthWrite=e.disableDepthWrite,this._originalForceDepthWrite=e.forceDepthWrite,this._applyBlendState(),this._enable(!0)}_applyBlendState(){this._isEnabled?(this._material.alphaMode=6,this._material.disableDepthWrite=!0,this._material.forceDepthWrite=!1):(this._material.alphaMode===6&&(this._material.alphaMode=this._originalAlphaMode),this._material.disableDepthWrite&&(this._material.disableDepthWrite=this._originalDisableDepthWrite),this._material.forceDepthWrite||(this._material.forceDepthWrite=this._originalForceDepthWrite))}getClassName(){return`GaussianSplattingOverdrawMaterialPlugin`}isCompatible(e){return e===0||e===1}getCustomCode(e,t=0){if(e!==`fragment`)return null;let n=t===1;return{CUSTOM_FRAGMENT_DEFINITIONS:n?`uniform splatOverdrawEnabled: f32;
uniform splatOverdrawIntensity: f32;`:`uniform float splatOverdrawEnabled;
uniform float splatOverdrawIntensity;`,CUSTOM_FRAGMENT_BEFORE_FRAGCOLOR:n?`if (uniforms.splatOverdrawEnabled > 0.5) { if (finalColor.a <= 0.0) { discard; } finalColor = vec4f(vec3f(uniforms.splatOverdrawIntensity), 1.0); }`:`if (splatOverdrawEnabled > 0.5) { if (finalColor.a <= 0.0) discard; finalColor = vec4(vec3(splatOverdrawIntensity), 1.0); }`}}getUniforms(){return{externalUniforms:[`splatOverdrawEnabled`,`splatOverdrawIntensity`]}}bindForSubMesh(e,t,n,r){r.effect?.setFloat(`splatOverdrawEnabled`,+!!this._isEnabled),r.effect?.setFloat(`splatOverdrawIntensity`,this._intensity)}dispose(){this.isEnabled=!1}serialize(){return{...super.serialize(),originalAlphaMode:this._originalAlphaMode,originalDisableDepthWrite:this._originalDisableDepthWrite,originalForceDepthWrite:this._originalForceDepthWrite}}parse(e,t,n){super.parse(e,t,n),this._isEnabled&&(this._originalAlphaMode=e.originalAlphaMode??this._originalAlphaMode,this._originalDisableDepthWrite=e.originalDisableDepthWrite??this._originalDisableDepthWrite,this._originalForceDepthWrite=e.originalForceDepthWrite??this._originalForceDepthWrite,this._applyBlendState())}copyTo(e){let t=e;super.copyTo(e),t._isEnabled&&(t._originalAlphaMode=this._originalAlphaMode,t._originalDisableDepthWrite=this._originalDisableDepthWrite,t._originalForceDepthWrite=this._originalForceDepthWrite,t._applyBlendState())}},(()=>{let a=typeof Symbol==`function`&&Symbol.metadata?Object.create(t[Symbol.metadata]??null):void 0;r=[T()],i=[T()],x(e,null,r,{kind:`getter`,name:`isEnabled`,static:!1,private:!1,access:{has:e=>`isEnabled`in e,get:e=>e.isEnabled},metadata:a},null,n),x(e,null,i,{kind:`getter`,name:`intensity`,static:!1,private:!1,access:{has:e=>`intensity`in e,get:e=>e.intensity},metadata:a},null,n),a&&Object.defineProperty(e,Symbol.metadata,{enumerable:!0,configurable:!0,writable:!0,value:a})})(),e})(),W=32,Mt=!1,Nt=null,Pt=!1;async function Ft(){try{await Promise.all([E(()=>import(`./gpsPreprocess.compute-DK6qazRP.js`),[],import.meta.url),E(()=>import(`./gpsScanBlocks.compute-BadrR9UX.js`),[],import.meta.url),E(()=>import(`./gpsScanSums.compute-CC837o8r.js`),[],import.meta.url),E(()=>import(`./gpsScanAdd.compute-6vlYJ0wP.js`),[],import.meta.url),E(()=>import(`./gpsPartition.compute-SXMcSTBB.js`),[],import.meta.url),E(()=>import(`./gpsSplat.compute-BghdBddG.js`),[],import.meta.url),E(()=>import(`./gpsResolve.compute-DO-Ikerm.js`),[],import.meta.url),E(()=>import(`./gpsHiZBuild.compute-CW4sfcg0.js`),[],import.meta.url),E(()=>import(`./gaussianPointSplattingBlit.vertex-HXRg3hyF.js`),[],import.meta.url),E(()=>import(`./gaussianPointSplattingBlit.fragment-CnzKWKtZ.js`),[],import.meta.url),E(()=>import(`./gaussianPointSplattingDepthBlit.fragment-DvwzKY6T.js`),[],import.meta.url)]),Mt=!0}catch(e){Pt=!0,Nt=null,l.Error(`GaussianSplattingMesh: failed to load point-splatting shaders: ${String(e)}`)}}function It(){!Mt&&!Nt&&(Pt=!1,Nt=Ft())}var Lt=new Float32Array(1),Rt=new Uint32Array(Lt.buffer);function zt(e,t){return(C(e)|C(t)<<16)>>>0}var Bt=class{constructor(e){this._colorMode=!1,this._depthMode=!1,this._projectionClipRange=new Float64Array(2),this._scale=1,this._renderScale=`auto`,this._occlusionCulling=!1,this._autoN=2,this._autoMeasuredGeneration=-1,this._lastRenderedGeneration=-1,this._autoRequestId=0,this._budgetReadPending=!1,this._resultReady=!1,this._colorHistoryReady=!1,this._colorUsesCameraTransform=!1,this._cameraFrameId=-1,this._cameraId=-1,this._progressReady=!1,this._computedWidth=0,this._computedHeight=0,this._progressFrameCount=0,this._progressGeneration=-1,this._progressCycleLength=0,this._streamingWarned=!1,this._sourceWarned=!1,this._opacityWarned=!1,this._workloadWarned=!1,this._invalidProjectionWarned=!1,this._renderer=null,this._blit=null,this._blitMesh=null,this._depthBlit=null,this._depthBlitMesh=null,this._computeObserver=null,this._cameraObserver=null,this._restoreObserver=null,this._splatCount=0,this._partCount=1,this._decodedPartCount=0,this._decodedRevision=-1,this._decodedShDegree=-1,this._partLocalMin=new Float32Array(3),this._partLocalMax=new Float32Array(3),this._partScratch=new Float32Array(40),this._decodedSplatsData=null,this._vpMatrix=new p,this._cameraVpMatrix=new p,this._inverseProjection=new p,this._outputSize={width:1,height:1},this._depthSpan=[0,0],this._mesh=e,this._scene=e.getScene()}get colorRenderMode(){return this._colorMode}set colorRenderMode(e){e!==this._colorMode&&(e&&!this._scene.getEngine().isWebGPU?l.Warn(`GaussianSplattingMesh: point-splatting render mode requires a WebGPU engine; ignoring.`):(this._colorMode=e,e||(this._colorHistoryReady=!1),e?(this._ensureCompute(),this._enableColorBlit()):(this._blitMesh?.setEnabled(!1),this._releaseComputeIfIdle())))}get depthRenderMode(){return this._depthMode}set depthRenderMode(e){e!==this._depthMode&&(e&&!this._scene.getEngine().isWebGPU?l.Warn(`GaussianSplattingMesh: point-splatting depth render mode requires a WebGPU engine; ignoring.`):(this._depthMode=e,e?(this._ensureCompute(),this._enableDepthBlit()):(this._depthBlitMesh?.setEnabled(!1),this._releaseComputeIfIdle())))}get progress(){return!this._computeActive||!this._progressReady||!this._renderer?null:{renderedFrameCount:this._progressFrameCount,accumulationVersion:this._progressGeneration,pixelCycleLength:this._progressCycleLength}}get _computeActive(){return(this._colorMode||this._depthMode)&&!Pt&&!this._mesh._pointStreamingUnsupported&&!this._hasUnsupportedSource&&!this._mesh._pointOpacityUnsupported}get _hasUnsupportedSource(){return this._mesh.useSog||!this._mesh._splatsData&&this._mesh.getTotalVertices()>0}get pointScale(){return this._scale}set pointScale(e){e!==this._scale&&(this._scale=e,this._renderer&&(this._renderer.pointScale=e,this._renderer.resetAccumulation()))}get occlusionCulling(){return this._occlusionCulling}set occlusionCulling(e){e!==this._occlusionCulling&&(this._occlusionCulling=e,this._renderer&&(this._renderer.occlusionCulling=e,this._renderer.resetAccumulation()))}_ensureCompute(){let e=this._scene.getEngine();It(),this._renderer||(ae(),this._renderer=new wt(e),this._renderer.pointScale=this._scale,this._renderer.occlusionCulling=this._occlusionCulling,this._decodedSplatsData=null),!this._mesh._pointStreamingUnsupported&&!this._hasUnsupportedSource&&this._isWorkloadSupported()&&this._syncData(),this._computeObserver||=this._scene.onBeforeRenderObservable.add(()=>{this._resultReady=!1}),this._cameraObserver||=this._scene.onBeforeCameraRenderObservable.add(e=>{this._cameraFrameId=this._scene.getFrameId(),this._cameraId=e.uniqueId,this._cameraVpMatrix.copyFrom(this._scene.getTransformMatrix())}),this._restoreObserver||=e.onContextRestoredObservable.add(()=>{this._releaseComputeResources(),this._releaseBlitResources(),this._ensureCompute(),this._colorMode&&this._enableColorBlit(),this._depthMode&&this._enableDepthBlit()})}_releaseComputeIfIdle(){this._colorMode||this._depthMode||(this._computeObserver&&=(this._scene.onBeforeRenderObservable.remove(this._computeObserver),null),this._cameraObserver&&=(this._scene.onBeforeCameraRenderObservable.remove(this._cameraObserver),null),this._restoreObserver&&=(this._scene.getEngine().onContextRestoredObservable.remove(this._restoreObserver),null),this._releaseComputeResources())}_releaseComputeResources(){this._autoRequestId++,this._renderer?.dispose(),this._renderer=null,this._decodedSplatsData=null,this._resultReady=!1,this._colorHistoryReady=!1,this._cameraFrameId=-1,this._progressReady=!1,this._budgetReadPending=!1,this._autoN=2,this._autoMeasuredGeneration=-1,this._lastRenderedGeneration=-1}_releaseBlitResources(){this._blit?.dispose(),this._blitMesh?.dispose(),this._depthBlit?.dispose(),this._depthBlitMesh?.dispose(),this._blit=null,this._blitMesh=null,this._depthBlit=null,this._depthBlitMesh=null}_createBlitMesh(e,t){let n=new a(e,this._scene),r=new w;return r.positions=[-1,-1,0,3,-1,0,-1,3,0],r.indices=[0,1,2],r.applyToMesh(n),n.material=t,n.doNotSerialize=!0,n.isPickable=!1,n.doNotSyncBoundingInfo=!0,n.setEnabled(!1),n.reservedDataStore={hidden:!0},n.computeWorldMatrix(!0),n._internalAbstractMeshDataInfo._pipelineWaitOwner=this._mesh._internalAbstractMeshDataInfo,n}_enableColorBlit(){this._blit||(this._blit=new Tt(this._mesh.name+`_blit`,this._scene),this._blit.doNotSerialize=!0),this._blitMesh||=this._createBlitMesh(this._mesh.name+`_blitMesh`,this._blit)}_enableDepthBlit(){this._depthBlit||(this._depthBlit=new Et(this._mesh.name+`_depthBlit`,this._scene),this._depthBlit.doNotSerialize=!0),this._depthBlitMesh||=this._createBlitMesh(this._mesh.name+`_depthBlitMesh`,this._depthBlit)}_isWorkloadSupported(){let e=this._mesh._splatsData,t=e?e.byteLength/W|0:0,n=this._mesh._shData?.length?this._mesh._shDegree:0,{width:r,height:i}=this._getOutputSize();return this._renderer.supportsWorkload(t,n,r,i)?!0:(this._workloadWarned||(this._workloadWarned=!0,l.Warn(`GaussianSplattingMesh: point splatting needs storage buffers larger than this device allows (${t} splats at ${r}x${i}); falling back to the classic renderer.`)),!1)}_syncData(){if(this._mesh._splatDataPending)return;let e=this._mesh._splatsData,t=e?e.byteLength/W|0:0,n=this._mesh.isCompound?this._mesh.partCount:1,r=this._mesh._splatDataRevision,i=this._mesh._shDegree;(e!==this._decodedSplatsData||t!==this._splatCount||n!==this._decodedPartCount||r!==this._decodedRevision||i!==this._decodedShDegree)&&(this._decodedSplatsData=e,this._decodedPartCount=n,this._decodedRevision=r,this._decodedShDegree=i,!e||t===0?this._splatCount=0:this._decode(e))}_decode(e){let t=new Uint8Array(e),n=new Float32Array(e),r=t.length/W|0,i=this._mesh._getPointDecodeInputs(),a=i.positions,o=i.flipY?-1:1,s=this._mesh.isCompound?i.partIndices:null,c=this._mesh.isCompound?this._mesh.partCount:1;if(s)for(let e=0;e<r;e++)s[e]+1>c&&(c=s[e]+1);let l=new Float32Array(r*4),u=new Uint32Array(r*4),d=new Uint32Array(r),f=this._packSh(this._mesh._shData??void 0,this._mesh._shDegree,r),m=new h,g=new p,_=new p,v=new p,y=new Float32Array(c*3).fill(1/0),b=new Float32Array(c*3).fill(-1/0),x=i.activeRanges,S=x?new Uint8Array(r):null;if(x&&S)for(let e=0;e<x.length;e+=2)S.fill(1,x[e],Math.min(r,x[e]+x[e+1]));for(let e=0;e<r;e++){let r=!S||S[e]!==0,i=a?a[4*e]:n[8*e],c=a?a[4*e+1]:n[8*e+1]*o,f=a?a[4*e+2]:n[8*e+2],h=W*e+28;m.set((t[h+1]-127.5)/127.5,(t[h+2]-127.5)/127.5,(t[h+3]-127.5)/127.5,-(t[h+0]-127.5)/127.5),m.normalize(),m.toRotationMatrix(g),p.ScalingToRef(n[8*e+3]*2,n[8*e+4]*2,n[8*e+5]*2,_),g.multiplyToRef(_,v);let x=v.m,C=s?s[e]:0;l[4*e+0]=i,l[4*e+1]=c,l[4*e+2]=f,l[4*e+3]=C;let w=C*3;r&&i<y[w]&&(y[w]=i),r&&c<y[w+1]&&(y[w+1]=c),r&&f<y[w+2]&&(y[w+2]=f),r&&i>b[w]&&(b[w]=i),r&&c>b[w+1]&&(b[w+1]=c),r&&f>b[w+2]&&(b[w+2]=f);let T=x[0]*x[0]+x[1]*x[1]+x[2]*x[2],E=x[0]*x[4]+x[1]*x[5]+x[2]*x[6],D=x[0]*x[8]+x[1]*x[9]+x[2]*x[10],O=x[4]*x[4]+x[5]*x[5]+x[6]*x[6],k=x[4]*x[8]+x[5]*x[9]+x[6]*x[10],A=x[8]*x[8]+x[9]*x[9]+x[10]*x[10],j=Math.max(Math.abs(T),Math.abs(E),Math.abs(D),Math.abs(O),Math.abs(k),Math.abs(A));j>0||(j=1);let M=1/j;u[4*e+0]=zt(T*M,E*M),u[4*e+1]=zt(D*M,O*M),u[4*e+2]=zt(k*M,A*M),Lt[0]=j,u[4*e+3]=Rt[0];let N=W*e+24;d[e]=t[N]|t[N+1]<<8|t[N+2]<<16|(r?t[N+3]:0)<<24}this._splatCount=r,this._partCount=c,this._partLocalMin=y,this._partLocalMax=b,this._partScratch.length!==c*40&&(this._partScratch=new Float32Array(c*40)),this._renderer.updateSplats(l,u,d,f,this._mesh._shDegree,r)}_packSh(e,t,n){if(!e||e.length===0||t<1)return null;let r=Ct(t),i=(t===1?3:t===2?8:t===3?15:24)*3,a=new Uint8Array(n*r);for(let t=0;t<n;t++){let n=t*r;for(let r=0;r<i;r++){let i=e[r/16|0];a[n+r]=i[t*16+r%16]}}return new Uint32Array(a.buffer)}_uploadParts(){this._renderer.debugActive=+!!this._packParts(),this._renderer.setPartData(this._partScratch,this._partCount)}_packParts(){let e=this._partCount;this._partScratch.length!==e*40&&(this._partScratch=new Float32Array(e*40));let t=this._partScratch,n=this._mesh.isCompound,r=this._mesh.computeWorldMatrix(!0);n&&this._mesh._syncPartProxyWorldMatrices();let i=(this._mesh.material?.alpha??1)*this._mesh.opacityScale,a=this._mesh.material?.pluginManager?.getPlugin(`GaussianSplattingDebug`),o=a?.constructor,s=a instanceof U&&o===U&&a.isDebugActive,c=null,l=0;if(a&&s){let t=a.getResolvedPartData(e,this._scene.getEngine(),this._mesh);c=t.data,l=t.maxPartCount}for(let a=0;a<e;a++){let e=(n?this._mesh.getWorldMatrixForPart(a):r).m,o=n?this._mesh.getPartVisibility(a):this._mesh.visibility,s=a*40;if(t.set(e,s),t[s+16]=o*i*(n?this._mesh.getPartOpacityScale(a):1),t[s+17]=0,t[s+18]=0,t[s+19]=0,c)for(let e=0;e<5;e++){let n=(l*e+a)*4,r=s+20+e*4;t[r]=c[n],t[r+1]=c[n+1],t[r+2]=c[n+2],t[r+3]=c[n+3]}else t[s+20]=-1e9,t[s+21]=-1e9,t[s+22]=-1e9,t[s+23]=1e9,t[s+24]=1e9,t[s+25]=1e9,t[s+26]=0,t[s+27]=1,t[s+28]=0,t[s+29]=1e9,t[s+30]=1,t[s+31]=0,t[s+32]=1,t[s+33]=1,t[s+34]=1,t[s+35]=1,t[s+36]=1,t[s+37]=0,t[s+38]=0,t[s+39]=0}return s}_depthInputsMatchColorHistory(){let e=this._renderer;if(!this._colorHistoryReady||!e)return!0;let t=this._mesh.material,n=this._colorUsesCameraTransform?this._getCameraTransform():this._vpMatrix;if(this._decodedSplatsData!==this._mesh._splatsData||this._decodedRevision!==this._mesh._splatDataRevision||this._decodedShDegree!==this._mesh._shDegree||!n?.equalsWithEpsilon(this._scene.getTransformMatrix(),1e-5)||e.kernelSize!==(t.kernelSize||z.KernelSize)||e.minPixelSize!==t.minPixelSize||e.compensation!==t.compensation)return!1;let r=+!!this._packParts();return e.debugActive===r&&e._matchesPartData(this._partScratch,this._partCount)}_getCameraTransform(){return this._cameraFrameId===this._scene.getFrameId()?this._cameraId===this._scene.activeCamera?.uniqueId?this._cameraVpMatrix:null:this._scene.activeCamera?.getTransformationMatrix()??null}_getProjectionClipRange(e){let t=this._scene.getEngine(),n=e.m,r=t.useReverseDepthBuffer?1:t.isNDCHalfZRange?0:-1,i=t.useReverseDepthBuffer?t.isNDCHalfZRange?0:-1:1,a=this._scene.useRightHandedSystem?-1:1,o=a*(n[14]-r*n[15])/(r*n[11]-n[10]),s=i*n[11]-n[10],c=s===0?1/0:a*(n[14]-i*n[15])/s;return!Number.isFinite(o)||!(c>o)||!(c>0)?null:(this._projectionClipRange[0]=o,this._projectionClipRange[1]=c===1/0?0:c,this._projectionClipRange)}_viewZSpan(e,t,n,r=!0){let i=1/0,a=-1/0,o=this._partScratch;for(let t=0;t<this._partCount;t++){let n=t*40,r=t*3,s=this._partLocalMin[r];if(!isFinite(s))continue;let c=this._partLocalMin[r+1],l=this._partLocalMin[r+2],u=this._partLocalMax[r],d=this._partLocalMax[r+1],f=this._partLocalMax[r+2];for(let t=0;t<8;t++){let r=t&1?u:s,p=t&2?d:c,m=t&4?f:l,h=o[n+0]*r+o[n+4]*p+o[n+8]*m+o[n+12],g=o[n+1]*r+o[n+5]*p+o[n+9]*m+o[n+13],_=o[n+2]*r+o[n+6]*p+o[n+10]*m+o[n+14],v=e[2]*h+e[6]*g+e[10]*_+e[14],y=this._scene.useRightHandedSystem?-v:v;y<i&&(i=y),y>a&&(a=y)}}let s=r?t:-1/0,c=r&&n>0?n:1/0;if(i=Math.max(s,i),a=Math.min(c,a),!isFinite(i)||a<i)this._depthSpan[0]=t,this._depthSpan[1]=n>t?n:t+1;else if(a===i){let e=Math.max(Math.abs(i)*.001,1e-4);this._depthSpan[0]=Math.max(s,i-e),this._depthSpan[1]=a+e}else this._depthSpan[0]=i,this._depthSpan[1]=a;return this._depthSpan}_coprimeStride(e){if(e<=2)return 1;let t=Math.max(1,Math.round(e*.6180339887)),n=t,r=e;for(;r!==0;){let e=n%r;n=r,r=e}for(;n!==1;)for(t++,n=t,r=e;r!==0;){let e=n%r;n=r,r=e}return t}_budget(){return this._scene.getEngine().hostInformation?.isMobile?typeof navigator<`u`&&navigator.userAgent&&/iPad|iPhone|iPod/.test(navigator.userAgent)?9e6:6e6:15e6}_updateAutoScale(e,t,n){!this._budgetReadPending&&this._renderer&&(this._budgetReadPending=!0,this._convergeAutoScaleAsync(e,t,n,this._autoRequestId))}async _convergeAutoScaleAsync(e,t,n,r){let i=this._renderer;if(i)try{let a=await i.readPointCountAsync();if(i!==this._renderer||!this._computeActive||r!==this._autoRequestId||this._renderScale!==`auto`)return;if(a>0){let r=a*e*e,o=Math.max(1,Math.min(8,Math.ceil(Math.sqrt(r/this._budget())))),s=!n||i.accumulationVersion!==t,c=o!==this._autoN;if(this._autoN=o,c&&i.resetAccumulation(),s)return;this._autoMeasuredGeneration=i.accumulationVersion}}catch(e){i===this._renderer&&this._computeActive&&l.Error(`GaussianSplattingMesh: point-splatting budget readback failed: ${String(e)}`)}finally{i===this._renderer&&(this._budgetReadPending=!1)}}_getOutputSize(e=!1){let t=this._scene.getEngine(),n=this._scene.activeCamera,r=this._scene.postProcessesEnabled?n?._getFirstPostProcess():null,i=n?.outputRenderTarget,a,o,s=this._depthMode&&!e?this._getCurrentDepthRenderer()?.getDepthMap():null;return s?(a=s.getRenderWidth(),o=s.getRenderHeight()):r&&r.width>0&&r.height>0?(a=r.width,o=r.height):i?(a=i.getRenderWidth(),o=i.getRenderHeight()):(a=t.getRenderWidth(!0),o=t.getRenderHeight(!0)),this._outputSize.width=Math.max(1,a),this._outputSize.height=Math.max(1,o),this._outputSize}_syncRenderInputs(){if(this._syncData(),this._splatCount===0)return;let e=this._mesh.material,t=e?.kernelSize||z.KernelSize,n=e?e.minPixelSize:z.MinPixelSize,r=e?.compensation??z.Compensation,i=this._renderer;(i.kernelSize!==t||i.minPixelSize!==n||i.compensation!==r)&&(i.kernelSize=t,i.minPixelSize=n,i.compensation=r,i.resetAccumulation()),this._uploadParts()}_runCompute(){if(this._resultReady=!1,this._progressReady=!1,(this._colorMode||this._depthMode)&&this._mesh._pointStreamingUnsupported&&!this._streamingWarned&&(this._streamingWarned=!0,l.Warn(`GaussianSplattingMesh: point splatting does not support streamed parts (their splats are GPU-decoded and never reach the retained CPU splat data); falling back to the classic renderer.`)),(this._colorMode||this._depthMode)&&this._mesh._pointOpacityUnsupported&&!this._opacityWarned&&(this._opacityWarned=!0,l.Warn(`GaussianSplattingMesh: point splatting does not support opacity above 1 (SOG v3); falling back to the classic renderer.`)),(this._colorMode||this._depthMode)&&this._hasUnsupportedSource&&!this._sourceWarned&&(this._sourceWarned=!0,l.Warn(`GaussianSplattingMesh: point splatting requires retained CPU splat data; GPU-only SOG textures and streams use the classic renderer.`)),!this._computeActive||!this._mesh.isEnabled()||!this._renderer||!Mt||this._hasUnsupportedView()||!this._isWorkloadSupported()||(this._syncRenderInputs(),this._splatCount===0))return;let e=this._scene.activeCamera,t=this._scene.getEngine(),{width:n,height:r}=this._getOutputSize(),i=this._renderScale,a=i===`auto`?this._autoN:Math.max(1,Math.min(8,Math.round(1/Math.max(i,.001)))),o=Math.max(1,Math.ceil(n/a)),s=Math.max(1,Math.ceil(r/a)),c=a*a,u=this._renderer.renderedFrameCount%c*this._coprimeStride(c)%c,d=u%a,f=Math.floor(u/a),p=this._scene.getViewMatrix(),m=this._scene.getProjectionMatrix(),h=m.determinant();if(!Number.isFinite(h)||h===0){this._invalidProjectionWarned||(this._invalidProjectionWarned=!0,l.Error(`GaussianSplattingMesh: the camera projection matrix is not finite and invertible; point splatting skips the mesh.`));return}this._invalidProjectionWarned=!1,m.invertToRef(this._inverseProjection),this._vpMatrix.copyFrom(this._scene.getTransformMatrix());let g=n*m.m[0]/(2*a),_=r*m.m[5]/(2*a),v=e.globalPosition;this._renderer.rightHandedSystem=this._scene.useRightHandedSystem,this._renderer.isOrthographic=Math.abs(m.m[15]-1)<.001;let y=this._mesh.material,b=St(m),x=b?null:this._getProjectionClipRange(m),S=x?.[0]??e.minZ,C=x?.[1]??(e.ignoreCameraMaxZ?0:e.maxZ),[w,T]=this._viewZSpan(p.m,S,C,!b);if(this._renderer.setCamera(p,this._vpMatrix,S,C,g,_,v.x,v.y,v.z,w,T),this._renderer.setProjectionMatrix(m,this._inverseProjection,t.useReverseDepthBuffer),!this._renderer.renderToBuffer(o,s,n,r,a,d,f))return;this._resultReady=!0,this._progressReady=!0,this._computedWidth=n,this._computedHeight=r,this._progressFrameCount=this._renderer.renderedFrameCount,this._progressGeneration=this._renderer.accumulationVersion,this._progressCycleLength=this._renderer.pixelCycleLength;let E=this._renderer.accumulationVersion,D=E!==this._lastRenderedGeneration;this._lastRenderedGeneration=E,i===`auto`&&this._autoMeasuredGeneration!==E&&this._updateAutoScale(a,E,!D);let O=this._renderer.accumBuffer,k=this._renderer.accumDepthBuffer;if(O&&k&&(this._colorMode&&this._blit&&(this._blit.setAccumBuffer(O),this._blit.setAccumDepthBuffer(k),this._blit.setResolution(this._renderer.outputWidth,this._renderer.outputHeight),this._blit.setInverseProjection(this._inverseProjection),this._blit.setLogarithmicDepthConstant(y?.useLogarithmicDepth?2/(Math.log(e.maxZ+1)/Math.LN2):0)),this._depthMode&&this._depthBlit)){this._depthBlit.setAccumBuffer(O),this._depthBlit.setAccumDepthBuffer(k),this._depthBlit.setResolution(this._renderer.outputWidth,this._renderer.outputHeight),this._depthBlit.setInverseProjection(this._inverseProjection);let n,r;e.mode===1?(n=!t.useReverseDepthBuffer&&t.isNDCHalfZRange?0:1,r=t.useReverseDepthBuffer&&t.isNDCHalfZRange?0:1):(n=t.useReverseDepthBuffer&&t.isNDCHalfZRange?e.minZ:t.isNDCHalfZRange?0:e.minZ,r=t.useReverseDepthBuffer&&t.isNDCHalfZRange?0:e.maxZ),this._depthBlit.setDepthValues(n,n+r),this._depthBlit.setReverseDepth(t.useReverseDepthBuffer)}}_hasUnsupportedView(){let e=this._scene,t=e.activeCamera;if(!t||e.floatingOriginMode)return!0;let n=t.getProjectionMatrix();if(!St(n)&&!this._getProjectionClipRange(n))return!0;let r=this._mesh.material;return(e.activeCameras?.length??0)>1||t._rigCameras.length>0||!!(r?.clipPlane||r?.clipPlane2||r?.clipPlane3||r?.clipPlane4||r?.clipPlane5||r?.clipPlane6)||!!(e.clipPlane||e.clipPlane2||e.clipPlane3||e.clipPlane4||e.clipPlane5||e.clipPlane6)}_isMainColorPass(){let e=this._scene.getEngine(),t=this._scene.activeCamera,n=t?.outputRenderTarget?.renderPassId??t?.renderPassId??0;return e.currentRenderPassId===n&&!this._mesh.getMaterialForRenderPass(e.currentRenderPassId)}_getCurrentDepthRenderer(){let e=this._scene._depthRenderer,t=this._scene.activeCamera;if(!e||!t)return null;let n=e[t.uniqueId];return!n||!n.enabled||n.getDepthMap().renderPassIds.indexOf(this._scene.getEngine().currentRenderPassId)===-1?null:n}_isDepthPass(){return!!this._getCurrentDepthRenderer()}dispose(){this._computeObserver&&=(this._scene.onBeforeRenderObservable.remove(this._computeObserver),null),this._cameraObserver&&=(this._scene.onBeforeCameraRenderObservable.remove(this._cameraObserver),null),this._restoreObserver&&=(this._scene.getEngine().onContextRestoredObservable.remove(this._restoreObserver),null),this._releaseComputeResources(),this._releaseBlitResources(),this._colorMode=!1,this._depthMode=!1}get renderScale(){return this._renderScale}set renderScale(e){e!==this._renderScale&&(this._renderScale=e,this._autoRequestId++,this._autoMeasuredGeneration=-1,this._renderer?.resetAccumulation())}invalidateDecodedSplats(){this._decodedSplatsData=null,this._renderer?.resetAccumulation()}_supportsSourceMaterialPlugins(){let e=this._mesh.material?.pluginManager?._plugins;if(!e)return!0;for(let t of e){let e=t.constructor;if(!(e===U&&t instanceof U||e===kt&&t instanceof kt&&!t.isEnabled||e===At&&t instanceof At&&!t.isEnabled||e===jt&&t instanceof jt&&!t.isEnabled))return!1}return!0}get handlesCurrentPass(){let e=this._mesh.getMaterialForRenderPass(this._scene.getEngine().currentRenderPassId),t=this._depthMode?this._getCurrentDepthRenderer():null,n=this._scene.activeCamera?.viewport,r=!!n&&n.x===0&&n.y===0&&n.width===1&&n.height===1,i=!!t&&(r||t.getDepthMap().ignoreCameraViewport)&&!this._scene.forceWireframe&&!this._scene.forcePointsCloud;if(e&&!t?._isGaussianSplattingDepthMaterial(e))return!1;let a=this._scene.fogEnabled&&this._scene.fogMode!==k.FOGMODE_NONE&&this._mesh.applyFog&&!!this._mesh.material?.fogEnabled,o=this._colorMode&&r&&this._mesh.material?.alphaMode===2&&this._mesh.material.needAlphaBlendingForMesh(this._mesh)&&!this._mesh.material.needAlphaTestingForMesh(this._mesh)&&this._mesh._getRenderingFillMode(this._mesh.material.fillMode)===g.TriangleFillMode&&this._mesh.material.constructor===z&&this._supportsSourceMaterialPlugins()&&!a;if(i&&t&&o){let e=t.getDepthMap(),n=this._getOutputSize(!0);i=e.getRenderWidth()===n.width&&e.getRenderHeight()===n.height&&this._depthInputsMatchColorHistory()}return(o&&this._isMainColorPass()||i)&&this._computeActive&&!this._hasUnsupportedView()&&(!this._renderer||this._isWorkloadSupported())}drawColorPass(e){if(!this.handlesCurrentPass)return this._computeActive||this._runCompute(),!1;let t=this._colorMode&&this._isMainColorPass(),n=this._depthMode&&this._isDepthPass(),{width:r,height:i}=this._getOutputSize();if(this._resultReady&&this._renderer&&(this._syncRenderInputs(),this._renderer.accumulationVersion!==this._progressGeneration&&(this._resultReady=!1)),this._resultReady&&this._vpMatrix.equalsWithEpsilon(this._scene.getTransformMatrix(),1e-5)&&this._computedWidth===r&&this._computedHeight===i||this._runCompute(),!this._resultReady)return!0;if(t&&(this._colorHistoryReady=!0,this._colorUsesCameraTransform=this._getCameraTransform()?.equalsWithEpsilon(this._vpMatrix,1e-5)??!1),t&&this._blitMesh&&this._blitMesh.subMeshes.length>0&&this._blit?.isReady(this._blitMesh,!1,this._blitMesh.subMeshes[0])){let t=this._blitMesh,n=this._mesh.material;if(n){this._blit.disableColorWrite=n.disableColorWrite,this._blit.disableDepthWrite=n.disableDepthWrite,this._blit.forceDepthWrite=n.forceDepthWrite,this._blit.depthFunction=n.depthFunction,this._blit.zOffset=n.zOffset,this._blit.zOffsetUnits=n.zOffsetUnits;let e=n.stencil,t=this._blit.stencil;t.enabled=e.enabled,t.mask=e.mask,t.func=e.func,t.funcRef=e.funcRef,t.funcMask=e.funcMask,t.opStencilFail=e.opStencilFail,t.opDepthFail=e.opDepthFail,t.opStencilDepthPass=e.opStencilDepthPass,t.backFunc=e.backFunc,t.backOpStencilFail=e.backOpStencilFail,t.backOpDepthFail=e.backOpDepthFail,t.backOpStencilDepthPass=e.backOpStencilDepthPass}return t.render(t.subMeshes[0],e,t),!0}if(n&&this._depthBlitMesh){let e=this._depthBlitMesh;if(e.subMeshes.length>0&&this._depthBlit?.isReady(e,!1,e.subMeshes[0]))return this._scene.getEngine().setAlphaMode(0),e.render(e.subMeshes[0],!1,e),!0}return!0}},Vt=!1;function Ht(){Vt||(Vt=!0,se(e=>new Bt(e)))}ae(),Ht(),ie(),ee();function Ut(e){let t=[],n=[],r=e.lines,i=e.colors,a=[],o=0;for(let e=0;e<r.length;e++){let s=r[e];for(let r=0;r<s.length;r++){let{x:c,y:l,z:u}=s[r];if(n.push(c,l,u),i){let{r:t,g:n,b:o,a:s}=i[e][r];a.push(t,n,o,s)}r>0&&(t.push(o-1),t.push(o)),o++}}let s=new w;return s.indices=t,s.positions=n,i&&(s.colors=a),s}function Wt(e){let t=e.dashSize||3,n=e.gapSize||1,r=e.dashNb||200,i=e.points,a=[],o=[],s=d.Zero(),c=0,l,u,f=0,p=0;for(;p<i.length-1;p++)i[p+1].subtractToRef(i[p],s),c+=s.length();let m=c/r,h=t*m/(t+n);for(p=0;p<i.length-1;p++){i[p+1].subtractToRef(i[p],s),l=Math.floor(s.length()/m),s.normalize();for(let e=0;e<l;e++)u=m*e,a.push(i[p].x+u*s.x,i[p].y+u*s.y,i[p].z+u*s.z),a.push(i[p].x+(u+h)*s.x,i[p].y+(u+h)*s.y,i[p].z+(u+h)*s.z),o.push(f,f+1),f+=2}let g=new w;return g.positions=a,g.indices=o,g}function Gt(e,t,n=null){let r=t.instance,i=t.lines,a=t.colors;if(r){let e=r.getVerticesData(v.PositionKind),t,n;a&&(t=r.getVerticesData(v.ColorKind));let o=0,s=0;for(let r=0;r<i.length;r++){let c=i[r];for(let i=0;i<c.length;i++)e[o]=c[i].x,e[o+1]=c[i].y,e[o+2]=c[i].z,a&&t&&(n=a[r],t[s]=n[i].r,t[s+1]=n[i].g,t[s+2]=n[i].b,t[s+3]=n[i].a,s+=4),o+=3}return r.updateVerticesData(v.PositionKind,e,!1,!1),a&&t&&r.updateVerticesData(v.ColorKind,t,!1,!1),r.refreshBoundingInfo(),r}let o=new de(e,n,null,void 0,void 0,!!a,t.useVertexAlpha,t.material);return Ut(t).applyToMesh(o,t.updatable),o}function Kt(e,t,n=null){let r=t.colors?[t.colors]:null;return Gt(e,{lines:[t.points],updatable:t.updatable,instance:t.instance,colors:r,useVertexAlpha:t.useVertexAlpha,material:t.material},n)}function qt(e,t,n=null){let r=t.points,i=t.instance,a=t.gapSize||1,o=t.dashSize||3;if(i)return(t.dashNb||t.dashSize||t.gapSize||t.useVertexAlpha||t.material)&&l.Warn(`You have used an option other than points with the instance option. Please be aware that these other options will be ignored.`),i.updateMeshPositions(e=>{let t=d.Zero(),n=e.length/6,a=0,o,s,c=0,l,u;for(l=0;l<r.length-1;l++)r[l+1].subtractToRef(r[l],t),a+=t.length();let f=a/n,p=i._creationDataStorage.dashSize,m=i._creationDataStorage.gapSize,h=p*f/(p+m);for(l=0;l<r.length-1;l++)for(r[l+1].subtractToRef(r[l],t),o=Math.floor(t.length()/f),t.normalize(),u=0;u<o&&c<e.length;)s=f*u,e[c]=r[l].x+s*t.x,e[c+1]=r[l].y+s*t.y,e[c+2]=r[l].z+s*t.z,e[c+3]=r[l].x+(s+h)*t.x,e[c+4]=r[l].y+(s+h)*t.y,e[c+5]=r[l].z+(s+h)*t.z,c+=6,u++;for(;c<e.length;)e[c]=r[l].x,e[c+1]=r[l].y,e[c+2]=r[l].z,c+=3},!1),i;let s=new de(e,n,null,void 0,void 0,void 0,t.useVertexAlpha,t.material);return Wt(t).applyToMesh(s,t.updatable),s._creationDataStorage=new m,s._creationDataStorage.dashSize=o,s._creationDataStorage.gapSize=a,s}var Jt=!1;function Yt(){Jt||(Jt=!0,w.CreateLineSystem=Ut,w.CreateDashedLines=Wt,a.CreateLines=(e,t,n=null,r=!1,i=null)=>Kt(e,{points:t,updatable:r,instance:i},n),a.CreateDashedLines=(e,t,n,r,i,a=null,o,s)=>qt(e,{points:t,dashSize:n,gapSize:r,dashNb:i,updatable:o,instance:s},a))}Yt();var Xt=.28209479177387814,Zt=3,Qt=1.5625;function G(e){let t=e.version??1;if(typeof t!=`number`||!Number.isInteger(t)||t<1||t>Zt)throw Error(`Unsupported SOG version ${String(t)}. Supported versions are integers from 1 to ${Zt}.`);return t}function $t(e,t,n,r){if(!t?.codebook){if(r||t)throw Error(`Missing codebook in SOG version ${n} ${e} data.`);return}let i=t.codebook;if(!(n<3)&&(!Array.isArray(i)||i.length<256||!i.slice(0,256).every(e=>typeof e==`number`&&Number.isFinite(e))))throw Error(`Invalid SOG ${e} codebook: 256 finite entries are required.`)}function K(e,t=G(e)){t<2||($t(`scales`,e.scales,t,!0),$t(`sh0`,e.sh0,t,!0),$t(`shN`,e.shN,t,!1))}function en(e,t,n,r){let i=(e-128)/127,a=(t-128)/127,o=(n-128)/127,s=Math.hypot(i,a,o),c=Math.PI/2*s,l=s>0?Math.sin(c)/s:0;r[0]=Math.cos(c),r[1]=i*l,r[2]=a*l,r[3]=o*l}async function q(e,t,n){return await new Promise((r,i)=>{let a=n.createCanvasImage();if(!a)throw Error(`Failed to create ImageBitmap`);a.onload=()=>{try{let e=n.createCanvas(a.width,a.height);if(!e)throw Error(`Failed to create canvas`);let t=e.getContext(`2d`);if(!t)throw Error(`Failed to get 2D context`);t.drawImage(a,0,0);let i=t.getImageData(0,0,e.width,e.height);r({bits:new Uint8Array(i.data.buffer),width:i.width,height:i.height})}catch(e){i(`Error loading image ${a.src} with exception: ${e}`)}},a.onerror=e=>{i(`Error loading image ${a.src} with exception: ${e}`)},a.crossOrigin=`anonymous`;let o;if(typeof e==`string`){if(!t)throw Error(`filename is required when using a URL`);a.src=e+t}else{let t=new Blob([e],{type:`image/webp`});o=URL.createObjectURL(t),a.src=o}})}async function tn(e,t,n){let r=G(e);K(e,r);let i=e.count?e.count:e.means.shape[0],a=r>=3?Qt:void 0,o=new ArrayBuffer(32*i),s=new Float32Array(o),c=new Float32Array(o),l=new Uint8ClampedArray(o),u=new Uint8ClampedArray(o),d=e=>Math.sign(e)*(Math.exp(Math.abs(e))-1),f=t[0].bits,p=t[1].bits;if(!Array.isArray(e.means.mins)||!Array.isArray(e.means.maxs))throw Error(`Missing arrays in SOG data.`);for(let t=0;t<i;t++){let n=t*4;for(let r=0;r<3;r++){let i=e.means.mins[r],a=e.means.maxs[r],o=p[n+r],c=f[n+r],l=o<<8|c,u=I.Lerp(i,a,l/65535);s[t*8+r]=d(u)}}let m=t[2].bits;if(r>=2){if(!e.scales.codebook)throw Error(`Missing codebook in SOG version ${r} scales data.`);for(let t=0;t<i;t++){let n=t*4;for(let r=0;r<3;r++){let i=e.scales.codebook[m[n+r]],a=Math.exp(i);c[t*8+3+r]=a}}}else{if(!Array.isArray(e.scales.mins)||!Array.isArray(e.scales.maxs))throw Error(`Missing arrays in SOG scales data.`);for(let t=0;t<i;t++){let n=t*4;for(let r=0;r<3;r++){let i=m[n+r],a=I.Lerp(e.scales.mins[r],e.scales.maxs[r],i/255),o=Math.exp(a);c[t*8+3+r]=o}}}let h=t[4].bits;if(r>=2){if(!e.sh0.codebook)throw Error(`Missing codebook in SOG version ${r} sh0 data.`);for(let t=0;t<i;t++){let n=t*4;for(let r=0;r<3;r++){let i=.5+e.sh0.codebook[h[n+r]]*Xt;l[t*32+24+r]=Math.max(0,Math.min(255,Math.round(255*i)))}if(r>=3){let e=h[n+3]/204;l[t*32+24+3]=Math.round(255*e*e/Qt)}else l[t*32+24+3]=h[n+3]}}else{if(!Array.isArray(e.sh0.mins)||!Array.isArray(e.sh0.maxs))throw Error(`Missing arrays in SOG sh0 data.`);for(let t=0;t<i;t++){let n=t*4;for(let r=0;r<4;r++){let i=e.sh0.mins[r],a=e.sh0.maxs[r],o=h[n+r],s=I.Lerp(i,a,o/255),c;c=r<3?.5+s*Xt:1/(1+Math.exp(-s)),l[t*32+24+r]=Math.max(0,Math.min(255,Math.round(255*c)))}}}let g=e=>(e/255-.5)*2/Math.SQRT2,_=t[3].bits,v=[0,0,0,0];for(let e=0;e<i;e++){if(r>=3){en(_[e*4+0],_[e*4+1],_[e*4+2],v),u[e*32+28+0]=v[0]*127.5+127.5,u[e*32+28+1]=v[1]*127.5+127.5,u[e*32+28+2]=v[2]*127.5+127.5,u[e*32+28+3]=v[3]*127.5+127.5;continue}let t=_[e*4+0],n=_[e*4+1],i=_[e*4+2],a=_[e*4+3],o=g(t),s=g(n),c=g(i),l=a-252,d=o*o+s*s+c*c,f=Math.sqrt(Math.max(0,1-d)),p;switch(l){case 0:p=[f,o,s,c];break;case 1:p=[o,f,s,c];break;case 2:p=[o,s,f,c];break;case 3:p=[o,s,c,f];break;default:throw Error(`Invalid quaternion mode`)}u[e*32+28+0]=p[0]*127.5+127.5,u[e*32+28+1]=p[1]*127.5+127.5,u[e*32+28+2]=p[2]*127.5+127.5,u[e*32+28+3]=p[3]*127.5+127.5}if(e.shN){let s=e.shN.bands?(e.shN.bands+1)**2-1:e.shN.shape[1]/3,c=e.shN.bands!==void 0&&e.shN.bands!==null?e.shN.bands:Math.round(Math.sqrt(s+1)-1),l=t[5].bits,u=t[6].bits,d=t[5].width,f=s*3,p=Math.ceil(f/16),m=n.getEngine().getCaps().maxTextureSize,h=Math.ceil(i/m),g=te(p,h*m*4*4);if(r>=2){if(!e.shN.codebook)throw Error(`Missing codebook in SOG version ${r} shN data.`);for(let t=0;t<i;t++){let n=u[t*4+0]+(u[t*4+1]<<8);r>=3&&(n+=u[t*4+2]<<16);let i=n%64*s,a=Math.floor(n/64);for(let n=0;n<s;n++)for(let r=0;r<3;r++){let o=n*3+r,s=g[Math.floor(o/16)],c=o%16,u=t*16,f=e.shN.codebook[l[(i+n)*4+r+a*d*4]]*127.5+127.5;s[c+u]=Math.max(0,Math.min(255,f))}}}else for(let t=0;t<i;t++){let n=u[t*4+0]+(u[t*4+1]<<8),r=n%64*s,i=Math.floor(n/64),a=e.shN.mins,o=e.shN.maxs;for(let e=0;e<3;e++)for(let n=0;n<s/3;n++){let s=n*3+e,c=g[Math.floor(s/16)],u=s%16,f=t*16,p=I.Lerp(a,o,l[(r+n)*4+e+i*d*4]/255)*127.5+127.5;c[u+f]=Math.max(0,Math.min(255,p))}}return await new Promise(t=>{t({mode:0,data:o,hasVertexColors:!1,sh:g,shDegree:c,trainedWithAntialiasing:e.model===`antialiased`,opacityScale:a})})}return await new Promise(t=>{t({mode:0,data:o,hasVertexColors:!1,trainedWithAntialiasing:e.model===`antialiased`,opacityScale:a})})}async function nn(e,t,n){let r,i;if(e instanceof Map){i=e;let t=i.get(`meta.json`);if(!t)throw Error(`meta.json not found in files Map`);r=JSON.parse(new TextDecoder().decode(t))}else r=e;K(r,G(r));let a=[...r.means.files,...r.scales.files,...r.quats.files,...r.sh0.files];r.shN&&a.push(...r.shN.files);let o=await Promise.all(a.map(async e=>i&&i.has(e)?await q(i.get(e),e,n.getEngine()):await q(t,e,n.getEngine())));return await tn(r,o,n)}function rn(e,t,n,r){let a=new i(t,n,r,b.TEXTUREFORMAT_RGBA,e,!1,!1,b.TEXTURE_NEAREST_SAMPLINGMODE,b.TEXTURETYPE_UNSIGNED_BYTE,b.TEXTURE_CREATIONFLAG_SAMPLED_DATA_ONLY);return a.wrapU=b.TEXTURE_CLAMP_ADDRESSMODE,a.wrapV=b.TEXTURE_CLAMP_ADDRESSMODE,a}function an(e,t){return rn(e,t.bits,t.width,t.height)}async function on(e,t,n){let r=n.getEngine();if(typeof createImageBitmap==`function`)try{let a=t.toLowerCase().endsWith(`.png`)?`image/png`:`image/webp`,o;if(typeof e==`string`){let n=await N.LoadFileAsync(e+t,!0);o=new Blob([n],{type:a})}else o=new Blob([e],{type:a});let s=await createImageBitmap(o,{premultiplyAlpha:`none`,colorSpaceConversion:`none`});try{let e=new i(null,s.width,s.height,b.TEXTUREFORMAT_RGBA,n,!1,!1,b.TEXTURE_NEAREST_SAMPLINGMODE,b.TEXTURETYPE_UNSIGNED_BYTE);e.wrapU=b.TEXTURE_CLAMP_ADDRESSMODE,e.wrapV=b.TEXTURE_CLAMP_ADDRESSMODE;let t=e.getInternalTexture();return t&&r.updateDynamicTexture(t,s,!1,!1),e}finally{s.close()}}catch{}return an(n,await q(e,t,r))}function sn(e,t,n,r){let i=e=>Math.sign(e)*(Math.exp(Math.abs(e))-1);if(!Array.isArray(e.means.mins)||!Array.isArray(e.means.maxs))throw Error(`Missing arrays in SOG data.`);let a=new Float32Array(r*4);for(let o=0;o<r;o++){let r=o*4;for(let s=0;s<3;s++){let c=n[r+s]<<8|t[r+s],l=I.Lerp(e.means.mins[s],e.means.maxs[s],c/65535);a[o*4+s]=i(l)}a[o*4+3]=1}return a}async function J(e,t,n,r=!0,a,o){let s,c;if(e instanceof Map){c=e;let t=c.get(`meta.json`);if(!t)throw Error(`meta.json not found in files Map`);s=JSON.parse(new TextDecoder().decode(t))}else s=e;let l=G(s);K(s,l);let u=async e=>c&&c.has(e)?await q(c.get(e),e,n.getEngine()):a?await q(new Uint8Array(await a.loadFileAsync(t+e,o)),e,n.getEngine()):await q(t,e,n.getEngine()),d=async e=>c&&c.has(e)?await on(c.get(e),e,n):a?await on(new Uint8Array(await a.loadFileAsync(t+e,o)),e,n):await on(t,e,n),f=[...s.scales.files,...s.quats.files,...s.sh0.files,...s.shN?.files??[]],p,m,h,g,_=null,v;if(r){let[e,t]=await Promise.all([Promise.all(s.means.files.map(u)),Promise.all(f.map(d))]);_=[e[0],e[1]],v=t,p=an(n,e[0]),m=an(n,e[1]),h=e[0].width,g=e[0].height}else{let[e,t]=await Promise.all([Promise.all(s.means.files.map(d)),Promise.all(f.map(d))]);v=t,p=e[0],m=e[1];let n=p.getSize();h=n.width,g=n.height}let y=s.count??s.means.shape[0],x=h*g;if(x<y)throw Error(`SOG texture contains ${x} texels, but metadata references ${y} splats.`);let S=v[0],C=v[1],w=v[2],T,E,D=0,O=0;s.shN&&v.length>=5&&(T=v[3],E=v[4],D=s.shN.bands?(s.shN.bands+1)**2-1:s.shN.shape[1]/3,O=s.shN.bands??Math.round(Math.sqrt(D+1)-1));let k;if(l>=2){let e=new Float32Array(768);s.scales.codebook&&e.set(s.scales.codebook.slice(0,256),0),s.sh0.codebook&&e.set(s.sh0.codebook.slice(0,256),256),s.shN?.codebook&&e.set(s.shN.codebook.slice(0,256),512),k=new i(e,768,1,b.TEXTUREFORMAT_R,n,!1,!1,b.TEXTURE_NEAREST_SAMPLINGMODE,b.TEXTURETYPE_FLOAT,b.TEXTURE_CREATIONFLAG_SAMPLED_DATA_ONLY),k.wrapU=b.TEXTURE_CLAMP_ADDRESSMODE,k.wrapV=b.TEXTURE_CLAMP_ADDRESSMODE}let A=s.means.mins,j=s.means.maxs,M={version:l>=3?3:l===2?2:1,splatCount:y,shDegree:O,meansTextureL:p,meansTextureU:m,scalesTexture:S,quatsTexture:C,sh0Texture:w,shCentroidsTexture:T,shLabelsTexture:E,codebookTexture:k,meansMin:[A[0],A[1],A[2]],meansMax:[j[0],j[1],j[2]],scalesMin:Array.isArray(s.scales.mins)?[s.scales.mins[0],s.scales.mins[1],s.scales.mins[2]]:void 0,scalesMax:Array.isArray(s.scales.maxs)?[s.scales.maxs[0],s.scales.maxs[1],s.scales.maxs[2]]:void 0,sh0Min:Array.isArray(s.sh0.mins)?[s.sh0.mins[0],s.sh0.mins[1],s.sh0.mins[2],s.sh0.mins[3]]:void 0,sh0Max:Array.isArray(s.sh0.maxs)?[s.sh0.maxs[0],s.sh0.maxs[1],s.sh0.maxs[2],s.sh0.maxs[3]]:void 0,shnMin:typeof s.shN?.mins==`number`?s.shN.mins:void 0,shnMax:typeof s.shN?.maxs==`number`?s.shN.maxs:void 0,shCoeffCount:D,positions:_?sn(s,_[0].bits,_[1].bits,y):new Float32Array};return{mode:0,data:new ArrayBuffer(0),hasVertexColors:!1,shDegree:O,sogTextures:M,trainedWithAntialiasing:s.model===`antialiased`}}ce();var Y=`precision highp float;
attribute vec3 position;
void main() {
    gl_Position = vec4(position.xy, 0.0, 1.0);
}
`,cn=`precision highp float;
precision highp int;

uniform sampler2D sogMeansLTex;
uniform sampler2D sogMeansUTex;
uniform sampler2D sogScalesTex;
uniform sampler2D sogQuatsTex;
uniform sampler2D sogSh0Tex;
uniform sampler2D sogCodebookTex;

uniform vec3 sogMeansMin;
uniform vec3 sogMeansMax;
uniform vec3 sogScalesMin;
uniform vec3 sogScalesMax;
uniform vec4 sogSh0Min;
uniform vec4 sogSh0Max;
uniform int uVersion;
uniform int uOffset;
uniform int uSourceOffset;
uniform int uCount;
uniform int uDestWidth;
uniform int uSrcWidth;

layout(location = 0) out vec4 glFragData[4];

mat3 transposeM(mat3 m) {
    return mat3(m[0][0], m[1][0], m[2][0], m[0][1], m[1][1], m[2][1], m[0][2], m[1][2], m[2][2]);
}

void main() {
    ivec2 p = ivec2(gl_FragCoord.xy);
    int global = p.y * uDestWidth + p.x;
    if (global < uOffset || global >= uOffset + uCount) {
        discard;
    }
    int k = global - uOffset + uSourceOffset;
    ivec2 src = ivec2(k - (k / uSrcWidth) * uSrcWidth, k / uSrcWidth);

    vec3 mL = texelFetch(sogMeansLTex, src, 0).xyz;
    vec3 mU = texelFetch(sogMeansUTex, src, 0).xyz;
    vec3 sRaw = texelFetch(sogScalesTex, src, 0).xyz;
    vec4 qRaw = texelFetch(sogQuatsTex, src, 0);
    vec4 c0 = texelFetch(sogSh0Tex, src, 0);

    // Position: q16 = (u<<8)|l normalized; n = lerp(min,max,q16); pos = sign(n)*(exp(|n|)-1)
    vec3 q16 = (mU * 256.0 + mL) * (255.0 / 65535.0);
    vec3 nPos = mix(sogMeansMin, sogMeansMax, q16);
    vec3 center = sign(nPos) * (exp(abs(nPos)) - vec3(1.0));

    // Scale (v1: lerp+exp ; v2+: codebook lookup)
    vec3 splatScale;
    if (uVersion >= 2) {
        vec3 sIdx = floor(sRaw * 255.0 + 0.5);
        splatScale.x = exp(texelFetch(sogCodebookTex, ivec2(int(sIdx.x), 0), 0).r);
        splatScale.y = exp(texelFetch(sogCodebookTex, ivec2(int(sIdx.y), 0), 0).r);
        splatScale.z = exp(texelFetch(sogCodebookTex, ivec2(int(sIdx.z), 0), 0).r);
    } else {
        splatScale = exp(mix(sogScalesMin, sogScalesMax, sRaw));
    }

    // Quaternion (v1/v2: largest-omitted, mode in alpha as 252 + omitted-index ; v3: 24-bit exponential map in RGB)
    vec4 quat;
    if (uVersion >= 3) {
        vec3 qp = (floor(qRaw.xyz * 255.0 + 0.5) - vec3(128.0)) / 127.0;
        float qr = length(qp);
        float qTheta = 1.5707963267948966 * qr;
        float qk = qr > 0.0 ? sin(qTheta) / qr : 0.0;
        quat = vec4(cos(qTheta), qp * qk);
    } else {
        const float invSqrt2 = 0.70710678118;
        vec3 qabc = (qRaw.xyz - vec3(0.5)) * 2.0 * invSqrt2;
        int qMode = int(qRaw.w * 255.0 + 0.5) - 252;
        float qd = sqrt(max(0.0, 1.0 - dot(qabc, qabc)));
        if (qMode == 0) {
            quat = vec4(qd, qabc.x, qabc.y, qabc.z);
        } else if (qMode == 1) {
            quat = vec4(qabc.x, qd, qabc.y, qabc.z);
        } else if (qMode == 2) {
            quat = vec4(qabc.x, qabc.y, qd, qabc.z);
        } else {
            quat = vec4(qabc.x, qabc.y, qabc.z, qd);
        }
    }

    float qw = quat.x, qx = quat.y, qy = quat.z, qz = quat.w;
    mat3 R = mat3(
        1.0 - 2.0 * (qy * qy + qz * qz), 2.0 * (qx * qy + qw * qz), 2.0 * (qx * qz - qw * qy),
        2.0 * (qx * qy - qw * qz), 1.0 - 2.0 * (qx * qx + qz * qz), 2.0 * (qy * qz + qw * qx),
        2.0 * (qx * qz + qw * qy), 2.0 * (qy * qz - qw * qx), 1.0 - 2.0 * (qx * qx + qy * qy)
    );
    mat3 S2 = mat3(
        4.0 * splatScale.x * splatScale.x, 0.0, 0.0,
        0.0, 4.0 * splatScale.y * splatScale.y, 0.0,
        0.0, 0.0, 4.0 * splatScale.z * splatScale.z
    );
    mat3 Sigma = R * S2 * transposeM(R);

    // Color (sh0)
    const float SH_C0 = 0.28209479177387814;
    vec3 colRgb;
    float colA;
    if (uVersion >= 2) {
        vec3 c3;
        c3.x = texelFetch(sogCodebookTex, ivec2(256 + int(c0.x * 255.0 + 0.5), 0), 0).r;
        c3.y = texelFetch(sogCodebookTex, ivec2(256 + int(c0.y * 255.0 + 0.5), 0), 0).r;
        c3.z = texelFetch(sogCodebookTex, ivec2(256 + int(c0.z * 255.0 + 0.5), 0), 0).r;
        colRgb = vec3(0.5) + c3 * SH_C0;
        if (uVersion >= 3) {
            // v3 opacity is (a / 204)^2 and can reach 1.5625: kept unclamped (half-float color target), the final blend alpha is clamped when drawing
            float a3 = c0.w * 255.0 / 204.0;
            colA = a3 * a3;
        } else {
            colA = c0.w;
        }
    } else {
        vec4 cLerp = mix(sogSh0Min, sogSh0Max, c0);
        colRgb = vec3(0.5) + cLerp.xyz * SH_C0;
        colA = 1.0 / (1.0 + exp(-cLerp.w));
    }

    glFragData[0] = vec4(center, 1.0);
    glFragData[1] = vec4(Sigma[0][0], Sigma[0][1], Sigma[0][2], Sigma[1][1]);
    glFragData[2] = vec4(Sigma[1][2], Sigma[2][2], 0.0, 0.0);
    glFragData[3] = vec4(clamp(colRgb, 0.0, 1.0), colA);
}
`,X=`
attribute position : vec3<f32>;
@vertex
fn main(input : VertexInputs) -> FragmentInputs {
    vertexOutputs.position = vec4<f32>(input.position.xy, 0.0, 1.0);
}
`,ln=`
var sogMeansLTexSampler : sampler;
var sogMeansLTex : texture_2d<f32>;
var sogMeansUTexSampler : sampler;
var sogMeansUTex : texture_2d<f32>;
var sogScalesTexSampler : sampler;
var sogScalesTex : texture_2d<f32>;
var sogQuatsTexSampler : sampler;
var sogQuatsTex : texture_2d<f32>;
var sogSh0TexSampler : sampler;
var sogSh0Tex : texture_2d<f32>;
var sogCodebookTexSampler : sampler;
var sogCodebookTex : texture_2d<f32>;

uniform sogMeansMin : vec3<f32>;
uniform sogMeansMax : vec3<f32>;
uniform sogScalesMin : vec3<f32>;
uniform sogScalesMax : vec3<f32>;
uniform sogSh0Min : vec4<f32>;
uniform sogSh0Max : vec4<f32>;
uniform uVersion : i32;
uniform uOffset : i32;
uniform uSourceOffset : i32;
uniform uCount : i32;
uniform uDestWidth : i32;
uniform uSrcWidth : i32;

@fragment
fn main(input : FragmentInputs) -> FragmentOutputs {
    let p : vec2<i32> = vec2<i32>(i32(fragmentInputs.position.x), i32(fragmentInputs.position.y));
    let global : i32 = p.y * uniforms.uDestWidth + p.x;
    if (global < uniforms.uOffset || global >= uniforms.uOffset + uniforms.uCount) {
        discard;
    }
    let k : i32 = global - uniforms.uOffset + uniforms.uSourceOffset;
    let src : vec2<i32> = vec2<i32>(k - (k / uniforms.uSrcWidth) * uniforms.uSrcWidth, k / uniforms.uSrcWidth);

    let mL : vec3<f32> = textureLoad(sogMeansLTex, src, 0).xyz;
    let mU : vec3<f32> = textureLoad(sogMeansUTex, src, 0).xyz;
    let sRaw : vec3<f32> = textureLoad(sogScalesTex, src, 0).xyz;
    let qRaw : vec4<f32> = textureLoad(sogQuatsTex, src, 0);
    let c0 : vec4<f32> = textureLoad(sogSh0Tex, src, 0);

    let q16 : vec3<f32> = (mU * 256.0 + mL) * (255.0 / 65535.0);
    let nPos : vec3<f32> = mix(uniforms.sogMeansMin, uniforms.sogMeansMax, q16);
    let center : vec3<f32> = sign(nPos) * (exp(abs(nPos)) - vec3<f32>(1.0));

    var splatScale : vec3<f32>;
    if (uniforms.uVersion >= 2) {
        let sIdx : vec3<f32> = floor(sRaw * 255.0 + 0.5);
        splatScale.x = exp(textureLoad(sogCodebookTex, vec2<i32>(i32(sIdx.x), 0), 0).r);
        splatScale.y = exp(textureLoad(sogCodebookTex, vec2<i32>(i32(sIdx.y), 0), 0).r);
        splatScale.z = exp(textureLoad(sogCodebookTex, vec2<i32>(i32(sIdx.z), 0), 0).r);
    } else {
        splatScale = exp(mix(uniforms.sogScalesMin, uniforms.sogScalesMax, sRaw));
    }

    var quat : vec4<f32>;
    if (uniforms.uVersion >= 3) {
        let qp : vec3<f32> = (floor(qRaw.xyz * 255.0 + 0.5) - vec3<f32>(128.0)) / 127.0;
        let qr : f32 = length(qp);
        let qTheta : f32 = 1.5707963267948966 * qr;
        var qk : f32 = 0.0;
        if (qr > 0.0) {
            qk = sin(qTheta) / qr;
        }
        quat = vec4<f32>(cos(qTheta), qp * qk);
    } else {
        let invSqrt2 : f32 = 0.70710678118;
        let qabc : vec3<f32> = (qRaw.xyz - vec3<f32>(0.5)) * 2.0 * invSqrt2;
        let qMode : i32 = i32(qRaw.w * 255.0 + 0.5) - 252;
        let qd : f32 = sqrt(max(0.0, 1.0 - dot(qabc, qabc)));
        if (qMode == 0) {
            quat = vec4<f32>(qd, qabc.x, qabc.y, qabc.z);
        } else if (qMode == 1) {
            quat = vec4<f32>(qabc.x, qd, qabc.y, qabc.z);
        } else if (qMode == 2) {
            quat = vec4<f32>(qabc.x, qabc.y, qd, qabc.z);
        } else {
            quat = vec4<f32>(qabc.x, qabc.y, qabc.z, qd);
        }
    }

    let qw : f32 = quat.x;
    let qx : f32 = quat.y;
    let qy : f32 = quat.z;
    let qz : f32 = quat.w;
    let R : mat3x3<f32> = mat3x3<f32>(
        1.0 - 2.0 * (qy * qy + qz * qz), 2.0 * (qx * qy + qw * qz), 2.0 * (qx * qz - qw * qy),
        2.0 * (qx * qy - qw * qz), 1.0 - 2.0 * (qx * qx + qz * qz), 2.0 * (qy * qz + qw * qx),
        2.0 * (qx * qz + qw * qy), 2.0 * (qy * qz - qw * qx), 1.0 - 2.0 * (qx * qx + qy * qy)
    );
    let S2 : mat3x3<f32> = mat3x3<f32>(
        4.0 * splatScale.x * splatScale.x, 0.0, 0.0,
        0.0, 4.0 * splatScale.y * splatScale.y, 0.0,
        0.0, 0.0, 4.0 * splatScale.z * splatScale.z
    );
    let Sigma : mat3x3<f32> = R * S2 * transpose(R);

    let SH_C0 : f32 = 0.28209479177387814;
    var colRgb : vec3<f32>;
    var colA : f32;
    if (uniforms.uVersion >= 2) {
        var c3 : vec3<f32>;
        c3.x = textureLoad(sogCodebookTex, vec2<i32>(256 + i32(c0.x * 255.0 + 0.5), 0), 0).r;
        c3.y = textureLoad(sogCodebookTex, vec2<i32>(256 + i32(c0.y * 255.0 + 0.5), 0), 0).r;
        c3.z = textureLoad(sogCodebookTex, vec2<i32>(256 + i32(c0.z * 255.0 + 0.5), 0), 0).r;
        colRgb = vec3<f32>(0.5) + c3 * SH_C0;
        if (uniforms.uVersion >= 3) {
            // v3 opacity is (a / 204)^2 and can reach 1.5625: kept unclamped (half-float color target), the final blend alpha is clamped when drawing
            let a3 : f32 = c0.w * 255.0 / 204.0;
            colA = a3 * a3;
        } else {
            colA = c0.w;
        }
    } else {
        let cLerp : vec4<f32> = mix(uniforms.sogSh0Min, uniforms.sogSh0Max, c0);
        colRgb = vec3<f32>(0.5) + cLerp.xyz * SH_C0;
        colA = 1.0 / (1.0 + exp(-cLerp.w));
    }

    fragmentOutputs.fragData0 = vec4<f32>(center, 1.0);
    fragmentOutputs.fragData1 = vec4<f32>(Sigma[0][0], Sigma[0][1], Sigma[0][2], Sigma[1][1]);
    fragmentOutputs.fragData2 = vec4<f32>(Sigma[1][2], Sigma[2][2], 0.0, 0.0);
    fragmentOutputs.fragData3 = vec4<f32>(clamp(colRgb, vec3<f32>(0.0), vec3<f32>(1.0)), colA);
}
`,un=`gsSogRotDecodeToWorkBuffer`,dn=`precision highp float;
precision highp int;

uniform sampler2D sogScalesTex;
uniform sampler2D sogQuatsTex;
uniform sampler2D sogCodebookTex;

uniform vec3 sogScalesMin;
uniform vec3 sogScalesMax;
uniform int uVersion;
uniform int uOffset;
uniform int uSourceOffset;
uniform int uCount;
uniform int uDestWidth;
uniform int uSrcWidth;

layout(location = 0) out vec4 glFragData[3];

void main() {
    ivec2 p = ivec2(gl_FragCoord.xy);
    int global = p.y * uDestWidth + p.x;
    if (global < uOffset || global >= uOffset + uCount) {
        discard;
    }
    int k = global - uOffset + uSourceOffset;
    ivec2 src = ivec2(k - (k / uSrcWidth) * uSrcWidth, k / uSrcWidth);

    vec3 sRaw = texelFetch(sogScalesTex, src, 0).xyz;
    vec4 qRaw = texelFetch(sogQuatsTex, src, 0);

    vec3 splatScale;
    if (uVersion >= 2) {
        vec3 sIdx = floor(sRaw * 255.0 + 0.5);
        splatScale.x = exp(texelFetch(sogCodebookTex, ivec2(int(sIdx.x), 0), 0).r);
        splatScale.y = exp(texelFetch(sogCodebookTex, ivec2(int(sIdx.y), 0), 0).r);
        splatScale.z = exp(texelFetch(sogCodebookTex, ivec2(int(sIdx.z), 0), 0).r);
    } else {
        splatScale = exp(mix(sogScalesMin, sogScalesMax, sRaw));
    }

    vec4 quat;
    if (uVersion >= 3) {
        vec3 qp = (floor(qRaw.xyz * 255.0 + 0.5) - vec3(128.0)) / 127.0;
        float qr = length(qp);
        float qTheta = 1.5707963267948966 * qr;
        float qk = qr > 0.0 ? sin(qTheta) / qr : 0.0;
        quat = vec4(cos(qTheta), qp * qk);
    } else {
        const float invSqrt2 = 0.70710678118;
        vec3 qabc = (qRaw.xyz - vec3(0.5)) * 2.0 * invSqrt2;
        int qMode = int(qRaw.w * 255.0 + 0.5) - 252;
        float qd = sqrt(max(0.0, 1.0 - dot(qabc, qabc)));
        if (qMode == 0) {
            quat = vec4(qd, qabc.x, qabc.y, qabc.z);
        } else if (qMode == 1) {
            quat = vec4(qabc.x, qd, qabc.y, qabc.z);
        } else if (qMode == 2) {
            quat = vec4(qabc.x, qabc.y, qd, qabc.z);
        } else {
            quat = vec4(qabc.x, qabc.y, qabc.z, qd);
        }
    }

    float qw = quat.x, qx = quat.y, qy = quat.z, qz = quat.w;
    mat3 R = mat3(
        1.0 - 2.0 * (qy * qy + qz * qz), 2.0 * (qx * qy + qw * qz), 2.0 * (qx * qz - qw * qy),
        2.0 * (qx * qy - qw * qz), 1.0 - 2.0 * (qx * qx + qz * qz), 2.0 * (qy * qz + qw * qx),
        2.0 * (qx * qz + qw * qy), 2.0 * (qy * qz - qw * qx), 1.0 - 2.0 * (qx * qx + qy * qy)
    );

    glFragData[0] = vec4(R[0], R[1].x);
    glFragData[1] = vec4(R[1].y, R[1].z, R[2].x, R[2].y);
    glFragData[2] = vec4(R[2].z, 2.0 * splatScale.x, 2.0 * splatScale.y, 2.0 * splatScale.z);
}
`,fn=`
var sogScalesTexSampler : sampler;
var sogScalesTex : texture_2d<f32>;
var sogQuatsTexSampler : sampler;
var sogQuatsTex : texture_2d<f32>;
var sogCodebookTexSampler : sampler;
var sogCodebookTex : texture_2d<f32>;

uniform sogScalesMin : vec3<f32>;
uniform sogScalesMax : vec3<f32>;
uniform uVersion : i32;
uniform uOffset : i32;
uniform uSourceOffset : i32;
uniform uCount : i32;
uniform uDestWidth : i32;
uniform uSrcWidth : i32;

@fragment
fn main(input : FragmentInputs) -> FragmentOutputs {
    let p : vec2<i32> = vec2<i32>(i32(fragmentInputs.position.x), i32(fragmentInputs.position.y));
    let global : i32 = p.y * uniforms.uDestWidth + p.x;
    if (global < uniforms.uOffset || global >= uniforms.uOffset + uniforms.uCount) {
        discard;
    }
    let k : i32 = global - uniforms.uOffset + uniforms.uSourceOffset;
    let src : vec2<i32> = vec2<i32>(k - (k / uniforms.uSrcWidth) * uniforms.uSrcWidth, k / uniforms.uSrcWidth);

    let sRaw : vec3<f32> = textureLoad(sogScalesTex, src, 0).xyz;
    let qRaw : vec4<f32> = textureLoad(sogQuatsTex, src, 0);

    var splatScale : vec3<f32>;
    if (uniforms.uVersion >= 2) {
        let sIdx : vec3<f32> = floor(sRaw * 255.0 + 0.5);
        splatScale.x = exp(textureLoad(sogCodebookTex, vec2<i32>(i32(sIdx.x), 0), 0).r);
        splatScale.y = exp(textureLoad(sogCodebookTex, vec2<i32>(i32(sIdx.y), 0), 0).r);
        splatScale.z = exp(textureLoad(sogCodebookTex, vec2<i32>(i32(sIdx.z), 0), 0).r);
    } else {
        splatScale = exp(mix(uniforms.sogScalesMin, uniforms.sogScalesMax, sRaw));
    }

    var quat : vec4<f32>;
    if (uniforms.uVersion >= 3) {
        let qp : vec3<f32> = (floor(qRaw.xyz * 255.0 + 0.5) - vec3<f32>(128.0)) / 127.0;
        let qr : f32 = length(qp);
        let qTheta : f32 = 1.5707963267948966 * qr;
        var qk : f32 = 0.0;
        if (qr > 0.0) {
            qk = sin(qTheta) / qr;
        }
        quat = vec4<f32>(cos(qTheta), qp * qk);
    } else {
        let invSqrt2 : f32 = 0.70710678118;
        let qabc : vec3<f32> = (qRaw.xyz - vec3<f32>(0.5)) * 2.0 * invSqrt2;
        let qMode : i32 = i32(qRaw.w * 255.0 + 0.5) - 252;
        let qd : f32 = sqrt(max(0.0, 1.0 - dot(qabc, qabc)));
        if (qMode == 0) {
            quat = vec4<f32>(qd, qabc.x, qabc.y, qabc.z);
        } else if (qMode == 1) {
            quat = vec4<f32>(qabc.x, qd, qabc.y, qabc.z);
        } else if (qMode == 2) {
            quat = vec4<f32>(qabc.x, qabc.y, qd, qabc.z);
        } else {
            quat = vec4<f32>(qabc.x, qabc.y, qabc.z, qd);
        }
    }

    let qw : f32 = quat.x;
    let qx : f32 = quat.y;
    let qy : f32 = quat.z;
    let qz : f32 = quat.w;
    let R : mat3x3<f32> = mat3x3<f32>(
        1.0 - 2.0 * (qy * qy + qz * qz), 2.0 * (qx * qy + qw * qz), 2.0 * (qx * qz - qw * qy),
        2.0 * (qx * qy - qw * qz), 1.0 - 2.0 * (qx * qx + qz * qz), 2.0 * (qy * qz + qw * qx),
        2.0 * (qx * qz + qw * qy), 2.0 * (qy * qz - qw * qx), 1.0 - 2.0 * (qx * qx + qy * qy)
    );

    fragmentOutputs.fragData0 = vec4<f32>(R[0], R[1].x);
    fragmentOutputs.fragData1 = vec4<f32>(R[1].y, R[1].z, R[2].x, R[2].y);
    fragmentOutputs.fragData2 = vec4<f32>(R[2].z, 2.0 * splatScale.x, 2.0 * splatScale.y, 2.0 * splatScale.z);
}
`,pn=`gsSogShDecodeToWorkBuffer`,mn=`precision highp float;
precision highp int;

uniform sampler2D sogShLabelsTex;
uniform sampler2D sogShCentroidsTex;
uniform sampler2D sogCodebookTex;
uniform float sogShnMin;
uniform float sogShnMax;
uniform int uVersion;
uniform int uOffset;
uniform int uSourceOffset;
uniform int uCount;
uniform int uDestWidth;
uniform int uSrcWidth;
uniform int uCoeffs;
uniform int uShTextureIndex;

layout(location = 0) out uvec4 outSh;

void main() {
    ivec2 p = ivec2(gl_FragCoord.xy);
    int global = p.y * uDestWidth + p.x;
    if (global < uOffset || global >= uOffset + uCount) {
        discard;
    }
    int kLocal = global - uOffset + uSourceOffset;

    // Label for this source splat (16-bit in r,g for v2 ; 24-bit in r,g,b for v3), indexed over the labels texture's own width.
    ivec2 lsz = textureSize(sogShLabelsTex, 0);
    ivec2 lsrc = ivec2(kLocal - (kLocal / lsz.x) * lsz.x, kLocal / lsz.x);
    vec4 labelRaw = texelFetch(sogShLabelsTex, lsrc, 0);
    int n = int(labelRaw.r * 255.0 + 0.5) + int(labelRaw.g * 255.0 + 0.5) * 256;
    if (uVersion >= 3) {
        n += int(labelRaw.b * 255.0 + 0.5) * 65536;
    }
    int u = (n - (n / 64) * 64) * uCoeffs;
    int v = n / 64;

    uint packed0 = 0u;
    uint packed1 = 0u;
    uint packed2 = 0u;
    uint packed3 = 0u;

    for (int b = 0; b < 16; b++) {
        int s = uShTextureIndex * 16 + b; // flat SH scalar index
        int kc = s / 3;                    // higher-order coefficient (0-based)
        int j = s - kc * 3;                // channel (0=r,1=g,2=b)
        float byteVal = 128.0;             // neutral (decompose(128) ~= 0)
        if (kc < uCoeffs) {
            vec4 centroidRaw = texelFetch(sogShCentroidsTex, ivec2(u + kc, v), 0);
            float ch = (j == 0) ? centroidRaw.r : ((j == 1) ? centroidRaw.g : centroidRaw.b);
            float coeff;
            if (uVersion >= 2) {
                int cidx = int(ch * 255.0 + 0.5);
                coeff = texelFetch(sogCodebookTex, ivec2(512 + cidx, 0), 0).r;
            } else {
                coeff = mix(sogShnMin, sogShnMax, ch);
            }
            byteVal = clamp(coeff * 127.5 + 127.5, 0.0, 255.0);
        }
        uint bv = uint(byteVal + 0.5);
        int comp = b / 4;
        uint contrib = bv << uint((b - comp * 4) * 8);
        if (comp == 0) { packed0 |= contrib; }
        else if (comp == 1) { packed1 |= contrib; }
        else if (comp == 2) { packed2 |= contrib; }
        else { packed3 |= contrib; }
    }
    outSh = uvec4(packed0, packed1, packed2, packed3);
}
`,hn=`
var sogShLabelsTexSampler : sampler;
var sogShLabelsTex : texture_2d<f32>;
var sogShCentroidsTexSampler : sampler;
var sogShCentroidsTex : texture_2d<f32>;
var sogCodebookTexSampler : sampler;
var sogCodebookTex : texture_2d<f32>;

uniform sogShnMin : f32;
uniform sogShnMax : f32;
uniform uVersion : i32;
uniform uOffset : i32;
uniform uSourceOffset : i32;
uniform uCount : i32;
uniform uDestWidth : i32;
uniform uSrcWidth : i32;
uniform uCoeffs : i32;
uniform uShTextureIndex : i32;

@fragment
fn main(input : FragmentInputs) -> FragmentOutputs {
    let p : vec2<i32> = vec2<i32>(i32(fragmentInputs.position.x), i32(fragmentInputs.position.y));
    let global : i32 = p.y * uniforms.uDestWidth + p.x;
    if (global < uniforms.uOffset || global >= uniforms.uOffset + uniforms.uCount) {
        discard;
    }
    let kLocal : i32 = global - uniforms.uOffset + uniforms.uSourceOffset;

    let lsz : vec2<i32> = vec2<i32>(textureDimensions(sogShLabelsTex, 0));
    let lsrc : vec2<i32> = vec2<i32>(kLocal - (kLocal / lsz.x) * lsz.x, kLocal / lsz.x);
    let labelRaw : vec4<f32> = textureLoad(sogShLabelsTex, lsrc, 0);
    var n : i32 = i32(labelRaw.r * 255.0 + 0.5) + i32(labelRaw.g * 255.0 + 0.5) * 256;
    if (uniforms.uVersion >= 3) {
        n = n + i32(labelRaw.b * 255.0 + 0.5) * 65536;
    }
    let u : i32 = (n - (n / 64) * 64) * uniforms.uCoeffs;
    let v : i32 = n / 64;

    var packed : array<u32, 4> = array<u32, 4>(0u, 0u, 0u, 0u);

    for (var b : i32 = 0; b < 16; b = b + 1) {
        let s : i32 = uniforms.uShTextureIndex * 16 + b;
        let kc : i32 = s / 3;
        let j : i32 = s - kc * 3;
        var byteVal : f32 = 128.0;
        if (kc < uniforms.uCoeffs) {
            let centroidRaw : vec4<f32> = textureLoad(sogShCentroidsTex, vec2<i32>(u + kc, v), 0);
            var ch : f32 = centroidRaw.b;
            if (j == 0) { ch = centroidRaw.r; } else if (j == 1) { ch = centroidRaw.g; }
            var coeff : f32;
            if (uniforms.uVersion >= 2) {
                let cidx : i32 = i32(ch * 255.0 + 0.5);
                coeff = textureLoad(sogCodebookTex, vec2<i32>(512 + cidx, 0), 0).r;
            } else {
                coeff = mix(uniforms.sogShnMin, uniforms.sogShnMax, ch);
            }
            byteVal = clamp(coeff * 127.5 + 127.5, 0.0, 255.0);
        }
        let bv : u32 = u32(byteVal + 0.5);
        let comp : i32 = b / 4;
        packed[comp] = packed[comp] | (bv << u32((b - comp * 4) * 8));
    }
    fragmentOutputs.fragData0 = vec4<u32>(packed[0], packed[1], packed[2], packed[3]);
}
`,gn=`gsWorkBufferRelayout`,_n=`precision highp float;
precision highp int;

uniform sampler2D uMapTex;
uniform sampler2D uSrc0;
uniform sampler2D uSrc1;
uniform sampler2D uSrc2;
uniform sampler2D uSrc3;
uniform int uDstWidth;
uniform int uSrcWidth;
uniform int uUseMap;
// Region-scoped relayout (hosted compound atlas), both default 0 (standalone square path unchanged):
//   uSrcBaseOffset — added to the map's (region-local) source index so pass 1 reads the correct GLOBAL atlas texel.
//   uDstBaseRow    — subtracted from the atlas destination row so pass 2's identity copy reads the region-local temp.
uniform int uSrcBaseOffset;
uniform int uDstBaseRow;

layout(location = 0) out vec4 glFragData[4];

void main() {
    ivec2 p = ivec2(gl_FragCoord.xy);
    int srcIdx;
    if (uUseMap == 1) {
        float m = texelFetch(uMapTex, p, 0).r;
        if (m < 0.0) {
            discard;
        }
        srcIdx = uSrcBaseOffset + int(m + 0.5);
    } else {
        srcIdx = (p.y - uDstBaseRow) * uDstWidth + p.x;
    }
    ivec2 s = ivec2(srcIdx - (srcIdx / uSrcWidth) * uSrcWidth, srcIdx / uSrcWidth);
    glFragData[0] = texelFetch(uSrc0, s, 0);
    glFragData[1] = texelFetch(uSrc1, s, 0);
    glFragData[2] = texelFetch(uSrc2, s, 0);
    glFragData[3] = texelFetch(uSrc3, s, 0);
}
`,vn=`gsWorkBufferShCopy`,yn=`precision highp float;
precision highp int;
precision highp usampler2D;

uniform sampler2D uMapTex;
uniform usampler2D uSrcSh;
uniform int uDstWidth;
uniform int uSrcWidth;
uniform int uUseMap;
uniform int uSrcBaseOffset;
uniform int uDstBaseRow;

layout(location = 0) out uvec4 outSh;

void main() {
    ivec2 p = ivec2(gl_FragCoord.xy);
    int srcIdx;
    if (uUseMap == 1) {
        float m = texelFetch(uMapTex, p, 0).r;
        if (m < 0.0) {
            discard;
        }
        srcIdx = uSrcBaseOffset + int(m + 0.5);
    } else {
        srcIdx = (p.y - uDstBaseRow) * uDstWidth + p.x;
    }
    ivec2 s = ivec2(srcIdx - (srcIdx / uSrcWidth) * uSrcWidth, srcIdx / uSrcWidth);
    outSh = texelFetch(uSrcSh, s, 0);
}
`,bn=`
var uMapTexSampler : sampler;
var uMapTex : texture_2d<f32>;
// Integer source sampled via textureLoad only — NO paired sampler (a sampler on a Uint texture fails WebGPU
// validation: "None of the supported sample types (Uint)"). Mirrors the draw shader's shTexture0 declaration.
var uSrcSh : texture_2d<u32>;

uniform uDstWidth : i32;
uniform uSrcWidth : i32;
uniform uUseMap : i32;
uniform uSrcBaseOffset : i32;
uniform uDstBaseRow : i32;

@fragment
fn main(input : FragmentInputs) -> FragmentOutputs {
    let p : vec2<i32> = vec2<i32>(i32(fragmentInputs.position.x), i32(fragmentInputs.position.y));
    var srcIdx : i32;
    if (uniforms.uUseMap == 1) {
        let m : f32 = textureLoad(uMapTex, p, 0).r;
        if (m < 0.0) {
            discard;
        }
        srcIdx = uniforms.uSrcBaseOffset + i32(m + 0.5);
    } else {
        srcIdx = (p.y - uniforms.uDstBaseRow) * uniforms.uDstWidth + p.x;
    }
    let s : vec2<i32> = vec2<i32>(srcIdx - (srcIdx / uniforms.uSrcWidth) * uniforms.uSrcWidth, srcIdx / uniforms.uSrcWidth);
    // Wrap in an explicit vec4<u32> so the WGSL processor emits an integer fragData location (its detection keys
    // off a literal vec4<u32>/vec4u in the assignment; a bare textureLoad(...) would default to vec4<f32>).
    fragmentOutputs.fragData0 = vec4<u32>(textureLoad(uSrcSh, s, 0));
}
`,xn=`gsWorkBufferRotCopy`,Sn=`precision highp float;
precision highp int;

uniform sampler2D uMapTex;
uniform sampler2D uSrc0;
uniform sampler2D uSrc1;
uniform sampler2D uSrc2;
uniform int uDstWidth;
uniform int uSrcWidth;
uniform int uUseMap;
uniform int uSrcBaseOffset;
uniform int uDstBaseRow;

layout(location = 0) out vec4 glFragData[3];

void main() {
    ivec2 p = ivec2(gl_FragCoord.xy);
    int srcIdx;
    if (uUseMap == 1) {
        float m = texelFetch(uMapTex, p, 0).r;
        if (m < 0.0) {
            discard;
        }
        srcIdx = uSrcBaseOffset + int(m + 0.5);
    } else {
        srcIdx = (p.y - uDstBaseRow) * uDstWidth + p.x;
    }
    ivec2 s = ivec2(srcIdx - (srcIdx / uSrcWidth) * uSrcWidth, srcIdx / uSrcWidth);
    glFragData[0] = texelFetch(uSrc0, s, 0);
    glFragData[1] = texelFetch(uSrc1, s, 0);
    glFragData[2] = texelFetch(uSrc2, s, 0);
}
`,Cn=`
var uMapTexSampler : sampler;
var uMapTex : texture_2d<f32>;
var uSrc0Sampler : sampler;
var uSrc0 : texture_2d<f32>;
var uSrc1Sampler : sampler;
var uSrc1 : texture_2d<f32>;
var uSrc2Sampler : sampler;
var uSrc2 : texture_2d<f32>;

uniform uDstWidth : i32;
uniform uSrcWidth : i32;
uniform uUseMap : i32;
uniform uSrcBaseOffset : i32;
uniform uDstBaseRow : i32;

@fragment
fn main(input : FragmentInputs) -> FragmentOutputs {
    let p : vec2<i32> = vec2<i32>(i32(fragmentInputs.position.x), i32(fragmentInputs.position.y));
    var srcIdx : i32;
    if (uniforms.uUseMap == 1) {
        let m : f32 = textureLoad(uMapTex, p, 0).r;
        if (m < 0.0) {
            discard;
        }
        srcIdx = uniforms.uSrcBaseOffset + i32(m + 0.5);
    } else {
        srcIdx = (p.y - uniforms.uDstBaseRow) * uniforms.uDstWidth + p.x;
    }
    let s : vec2<i32> = vec2<i32>(srcIdx - (srcIdx / uniforms.uSrcWidth) * uniforms.uSrcWidth, srcIdx / uniforms.uSrcWidth);
    fragmentOutputs.fragData0 = textureLoad(uSrc0, s, 0);
    fragmentOutputs.fragData1 = textureLoad(uSrc1, s, 0);
    fragmentOutputs.fragData2 = textureLoad(uSrc2, s, 0);
}
`,wn=`
var uMapTexSampler : sampler;
var uMapTex : texture_2d<f32>;
var uSrc0Sampler : sampler;
var uSrc0 : texture_2d<f32>;
var uSrc1Sampler : sampler;
var uSrc1 : texture_2d<f32>;
var uSrc2Sampler : sampler;
var uSrc2 : texture_2d<f32>;
var uSrc3Sampler : sampler;
var uSrc3 : texture_2d<f32>;

uniform uDstWidth : i32;
uniform uSrcWidth : i32;
uniform uUseMap : i32;
// Region-scoped relayout (hosted compound atlas), both default 0 (standalone square path unchanged).
uniform uSrcBaseOffset : i32;
uniform uDstBaseRow : i32;

@fragment
fn main(input : FragmentInputs) -> FragmentOutputs {
    let p : vec2<i32> = vec2<i32>(i32(fragmentInputs.position.x), i32(fragmentInputs.position.y));
    var srcIdx : i32;
    if (uniforms.uUseMap == 1) {
        let m : f32 = textureLoad(uMapTex, p, 0).r;
        if (m < 0.0) {
            discard;
        }
        srcIdx = uniforms.uSrcBaseOffset + i32(m + 0.5);
    } else {
        srcIdx = (p.y - uniforms.uDstBaseRow) * uniforms.uDstWidth + p.x;
    }
    let s : vec2<i32> = vec2<i32>(srcIdx - (srcIdx / uniforms.uSrcWidth) * uniforms.uSrcWidth, srcIdx / uniforms.uSrcWidth);
    fragmentOutputs.fragData0 = textureLoad(uSrc0, s, 0);
    fragmentOutputs.fragData1 = textureLoad(uSrc1, s, 0);
    fragmentOutputs.fragData2 = textureLoad(uSrc2, s, 0);
    fragmentOutputs.fragData3 = textureLoad(uSrc3, s, 0);
}
`;function Tn(e){let t=!!e.textureHalfFloatRender;return{cov:t?b.TEXTURETYPE_HALF_FLOAT:b.TEXTURETYPE_FLOAT,color:t?b.TEXTURETYPE_HALF_FLOAT:e.textureFloatRender?b.TEXTURETYPE_FLOAT:b.TEXTURETYPE_UNSIGNED_BYTE,rotation:t?b.TEXTURETYPE_HALF_FLOAT:b.TEXTURETYPE_FLOAT}}var En=e=>e===b.TEXTURETYPE_FLOAT?16:e===b.TEXTURETYPE_HALF_FLOAT?8:4;function Dn(e,t,n){let r=Tn(e);return 16+2*En(r.cov)+En(r.color)+t*16+(n?3*En(r.rotation):0)}var On=class{get supportsAsyncCentersReadback(){let e=this._scene.getEngine();if(e.isWebGPU)return!0;let t=e;return!!t._gl&&typeof t._readPixelsAsync==`function`&&(t.webGLVersion??0)>=2}get textureSize(){return this._textureSize}get textures(){return this._mrt.textures}get shTextures(){return this._shMrts.map(e=>e.textures[0])}get rotationTextures(){return this._rotMrt?this._rotMrt.textures:[]}constructor(e,t,n,r,i){if(this._copyMaterial=null,this._relayoutMapData=null,this._relayoutMapTexture=null,this._backupMrt=null,this._disposed=!1,this._colorsSupportOverUnity=!0,this._readFbo=null,this._shMrts=[],this._ownsShMrts=!1,this._shMaterial=null,this._shCopyMaterial=null,this._backupShMrts=null,this._rotMrt=null,this._ownsRotMrt=!1,this._rotMaterial=null,this._rotCopyMaterial=null,this._backupRotMrt=null,this._scene=e,this._shaderLanguage=+!!e.getEngine().isWebGPU,this._capacity=Math.max(1,t),n?(this._mrt=n.mrt,this._textureSize=n.width,this._baseOffset=n.baseOffset,this._ownsMrt=!1):(this._textureSize=Math.max(1,Math.ceil(Math.sqrt(Math.max(1,t)))),this._baseOffset=0,this._ownsMrt=!0,this._mrt=this._createMrt(`gsWorkBuffer`,!0)),r&&r.textureCount>0){if(r.externalMrts)this._shMrts=r.externalMrts.slice(0,r.textureCount),this._ownsShMrts=!1;else{for(let e=0;e<r.textureCount;e++)this._shMrts.push(this._createShMrt(`gsWorkBufferSh${e}`,!0));this._ownsShMrts=!0}this._shMaterial=this._createShMaterial()}i&&(i.externalMrt?(this._rotMrt=i.externalMrt,this._ownsRotMrt=!1):(this._rotMrt=this._createRotMrt(`gsWorkBufferRot`,!0),this._ownsRotMrt=!0),this._rotMaterial=this._createRotMaterial()),this._material=this._createMaterial(),this._quad=this._createQuad(),this._quad.material=this._material,this._ownsMrt||this.isRelayoutReady()}rebindAtlas(e){this._ownsMrt||(this._mrt=e)}rebindShAtlas(e){!this._ownsShMrts&&e&&this._shMrts.length&&(this._shMrts=e.slice(0,this._shMrts.length))}rebindRotAtlas(e){!this._ownsRotMrt&&e&&this._rotMrt&&(this._rotMrt=e)}setBaseOffset(e){this._ownsMrt||(this._baseOffset=e)}get canBackup(){return this._disposed||this._ownsMrt?!1:this.isRelayoutReady()}backupRegion(){if(this._disposed||this._ownsMrt)return;if(!this.isRelayoutReady()){l.Warn(`GaussianSplattingWorkBuffer: backup skipped because the copy shaders are not ready; streamed region data may be lost on the atlas rebuild.`);return}let e=this._textureSize,t=Math.max(1,Math.floor(this._capacity/e)),n=Math.floor(this._baseOffset/e);if(this._backupMrt||=this._createMrt(`gsAtlasBackup`,!1,e,t),this._renderRelayoutPass(this._backupMrt,this._mrt.textures,this._mrt.textures[0],0,e,e,0,-n),this._shMrts.length&&this._shCopyMaterial){this._backupShMrts||=this._shMrts.map((n,r)=>this._createShMrt(`gsShAtlasBackup${r}`,!1,e,t));for(let t=0;t<this._shMrts.length;t++)this._renderShCopyPass(this._backupShMrts[t],this._shMrts[t].textures[0],this._mrt.textures[0],0,e,e,0,-n)}this._rotMrt&&this._rotCopyMaterial&&(this._backupRotMrt||=this._createRotMrt(`gsRotAtlasBackup`,!1,e,t),this._renderRotCopyPass(this._backupRotMrt,this._rotMrt.textures,this._mrt.textures[0],0,e,e,0,-n)),this._quad.material=this._material}restoreRegion(){if(this._disposed||this._ownsMrt||!this._backupMrt||!this._copyMaterial)return;let e=this._textureSize,t=Math.max(1,Math.floor(this._capacity/e)),n=Math.floor(this._baseOffset/e),r=this._scene.getEngine();r.enableScissor(0,n,e,t);try{if(this._renderRelayoutPass(this._mrt,this._backupMrt.textures,this._backupMrt.textures[0],0,e,e,0,n),this._backupShMrts&&this._shMrts.length&&this._shCopyMaterial)for(let t=0;t<this._shMrts.length&&t<this._backupShMrts.length;t++)this._renderShCopyPass(this._shMrts[t],this._backupShMrts[t].textures[0],this._mrt.textures[0],0,e,e,0,n);this._backupRotMrt&&this._rotMrt&&this._rotCopyMaterial&&this._renderRotCopyPass(this._rotMrt,this._backupRotMrt.textures,this._mrt.textures[0],0,e,e,0,n)}finally{r.disableScissor(),this._quad.material=this._material}if(this._backupMrt.dispose(),this._backupMrt=null,this._backupShMrts){for(let e of this._backupShMrts)e.dispose();this._backupShMrts=null}this._backupRotMrt?.dispose(),this._backupRotMrt=null}_createMrt(e,t,n=this._textureSize,r=this._textureSize){let i=Tn(this._scene.getEngine()._caps),a=i.cov,o=i.color;this._colorsSupportOverUnity=o!==b.TEXTURETYPE_UNSIGNED_BYTE;let s=new fe(e,{width:n,height:r},4,this._scene,{types:[b.TEXTURETYPE_FLOAT,a,a,o],samplingModes:[b.TEXTURE_NEAREST_SAMPLINGMODE,b.TEXTURE_NEAREST_SAMPLINGMODE,b.TEXTURE_NEAREST_SAMPLINGMODE,b.TEXTURE_NEAREST_SAMPLINGMODE],formats:[b.TEXTUREFORMAT_RGBA,b.TEXTUREFORMAT_RGBA,b.TEXTUREFORMAT_RGBA,b.TEXTUREFORMAT_RGBA],generateDepthBuffer:!1,generateDepthTexture:!1,generateMipMaps:!1},[`${e}Centers`,`${e}CovA`,`${e}CovB`,`${e}Colors`]);return s.clearColor=new f(0,0,0,0),s.renderList=[],t&&s.onClearObservable.add(()=>{}),s}_createShMrt(e,t,n=this._textureSize,r=this._textureSize){let i=new fe(e,{width:n,height:r},1,this._scene,{types:[b.TEXTURETYPE_UNSIGNED_INTEGER],formats:[b.TEXTUREFORMAT_RGBA_INTEGER],samplingModes:[b.TEXTURE_NEAREST_SAMPLINGMODE],generateDepthBuffer:!1,generateDepthTexture:!1,generateMipMaps:!1},[e]);return i.clearColor=new f(0,0,0,0),i.renderList=[],t&&i.onClearObservable.add(()=>{}),i}_createRotMrt(e,t,n=this._textureSize,r=this._textureSize){let i=Tn(this._scene.getEngine()._caps).rotation,a=new fe(e,{width:n,height:r},3,this._scene,{types:[i,i,i],formats:[b.TEXTUREFORMAT_RGBA,b.TEXTUREFORMAT_RGBA,b.TEXTUREFORMAT_RGBA],samplingModes:[b.TEXTURE_NEAREST_SAMPLINGMODE,b.TEXTURE_NEAREST_SAMPLINGMODE,b.TEXTURE_NEAREST_SAMPLINGMODE],generateDepthBuffer:!1,generateDepthTexture:!1,generateMipMaps:!1},[`${e}A`,`${e}B`,`${e}Scale`]);return a.clearColor=new f(0,0,0,0),a.renderList=[],t&&a.onClearObservable.add(()=>{}),a}_colorTargetSupportsOverUnity(){let e=this._mrt.textures[3]?.getInternalTexture()?.type;return e===void 0?this._colorsSupportOverUnity:e===b.TEXTURETYPE_HALF_FLOAT||e===b.TEXTURETYPE_FLOAT}async decodeAsync(e,t,n,r){if(this._disposed)return;if(e.version>=3&&!this._colorTargetSupportsOverUnity())throw Error(`SOG version 3 requires a half-float or float renderable color target, which this device does not support.`);let i=n??0,a=r??e.splatCount-i;if(n!==void 0||r!==void 0){if(!Number.isSafeInteger(e.splatCount)||e.splatCount<0||!Number.isSafeInteger(i)||i<0||!Number.isSafeInteger(a)||a<0||i+a>e.splatCount||!Number.isSafeInteger(t)||t<0||t+a>this._capacity)throw RangeError(`GaussianSplattingWorkBuffer: invalid source or destination decode range.`);if(a===0)return}this._applyPack(e,i,a);let o=this._shMaterial!==null&&this._shMrts.length>0;o&&this._applyShPack(e,i,a);let s=this._rotMaterial!==null&&this._rotMrt!==null;s&&this._applyRotPack(e,i,a),await new Promise(e=>{let n=()=>{if(this._disposed){e();return}if(!this._material.isReady(this._quad)||o&&!this._shMaterial.isReady(this._quad)||s&&!this._rotMaterial.isReady(this._quad)){this._scene.onBeforeRenderObservable.addOnce(n);return}let r=this._textureSize,i=this._baseOffset+t;this._material.setInt(`uOffset`,i),o&&this._shMaterial.setInt(`uOffset`,i),s&&this._rotMaterial.setInt(`uOffset`,i);let c=Math.floor(i/r),l=Math.max(1,Math.ceil((i+a)/r)-c),u=this._scene.getEngine();u.enableScissor(0,c,r,l);try{if(this._quad.material=this._material,this._mrt.renderList=[this._quad],this._mrt.render(),o){for(let e=0;e<this._shMrts.length;e++)this._shMaterial.setInt(`uShTextureIndex`,e),this._quad.material=this._shMaterial,this._shMrts[e].renderList=[this._quad],this._shMrts[e].render();this._quad.material=this._material}s&&(this._quad.material=this._rotMaterial,this._rotMrt.renderList=[this._quad],this._rotMrt.render(),this._quad.material=this._material)}finally{u.disableScissor()}e()};this._scene.onBeforeRenderObservable.addOnce(n)})}isRelayoutReady(){if(this._disposed)return!1;this._copyMaterial||=this._createCopyMaterial(),this._shMrts.length&&!this._shCopyMaterial&&(this._shCopyMaterial=this._createShCopyMaterial()),this._rotMrt&&!this._rotCopyMaterial&&(this._rotCopyMaterial=this._createRotCopyMaterial()),this._bindCopyMaterialsToAtlas();let e=this._shMrts.length===0||this._shCopyMaterial!==null&&this._shCopyMaterial.isReady(this._quad),t=!this._rotMrt||this._rotCopyMaterial!==null&&this._rotCopyMaterial.isReady(this._quad);return this._copyMaterial.isReady(this._quad)&&e&&t}_bindCopyMaterialsToAtlas(){let e=this._mrt.textures;if(this._copyMaterial&&(this._copyMaterial.setTexture(`uMapTex`,e[0]),this._copyMaterial.setTexture(`uSrc0`,e[0]),this._copyMaterial.setTexture(`uSrc1`,e[1]),this._copyMaterial.setTexture(`uSrc2`,e[2]),this._copyMaterial.setTexture(`uSrc3`,e[3])),this._shCopyMaterial&&this._shMrts.length&&(this._shCopyMaterial.setTexture(`uMapTex`,e[0]),this._shCopyMaterial.setTexture(`uSrcSh`,this._shMrts[0].textures[0])),this._rotCopyMaterial&&this._rotMrt){let t=this._rotMrt.textures;this._rotCopyMaterial.setTexture(`uMapTex`,e[0]),this._rotCopyMaterial.setTexture(`uSrc0`,t[0]),this._rotCopyMaterial.setTexture(`uSrc1`,t[1]),this._rotCopyMaterial.setTexture(`uSrc2`,t[2])}}relayoutSync(e){if(this._disposed||!this._copyMaterial)return;let t=this._textureSize,n=t,r=this._ownsMrt?t:Math.max(1,Math.floor(this._capacity/t));this._relayoutMapData||=new Float32Array(n*r);let a=this._relayoutMapData;a.fill(-1),a.set(e.subarray(0,Math.min(e.length,a.length))),this._relayoutMapTexture?this._relayoutMapTexture.update(a):this._relayoutMapTexture=new i(a,n,r,b.TEXTUREFORMAT_R,this._scene,!1,!1,b.TEXTURE_NEAREST_SAMPLINGMODE,b.TEXTURETYPE_FLOAT,b.TEXTURE_CREATIONFLAG_SAMPLED_DATA_ONLY);let o=this._relayoutMapTexture;if(this._ownsMrt){let e=this._createMrt(`gsRelayoutTemp`,!1);try{this._renderRelayoutPass(e,this._mrt.textures,o,1),this._renderRelayoutPass(this._mrt,e.textures,o,0)}finally{e.dispose()}if(this._shMrts.length&&this._shCopyMaterial)for(let e=0;e<this._shMrts.length;e++){let t=this._createShMrt(`gsShRelayoutTemp`,!1);try{this._renderShCopyPass(t,this._shMrts[e].textures[0],o,1),this._renderShCopyPass(this._shMrts[e],t.textures[0],o,0)}finally{t.dispose()}}if(this._rotMrt&&this._rotCopyMaterial){let e=this._createRotMrt(`gsRotRelayoutTemp`,!1);try{this._renderRotCopyPass(e,this._rotMrt.textures,o,1),this._renderRotCopyPass(this._rotMrt,e.textures,o,0)}finally{e.dispose()}}this._quad.material=this._material;return}let s=Math.floor(this._baseOffset/t),c=r,l=this._scene.getEngine(),u=this._createMrt(`gsRelayoutTemp`,!1,t,c),d=this._shMrts.length&&this._shCopyMaterial?this._shMrts.map((e,n)=>this._createShMrt(`gsShRelayoutTemp${n}`,!1,t,c)):[],f=this._rotMrt&&this._rotCopyMaterial?this._createRotMrt(`gsRotRelayoutTemp`,!1,t,c):null;try{this._renderRelayoutPass(u,this._mrt.textures,o,1,t,t,this._baseOffset,0);for(let e=0;e<d.length;e++)this._renderShCopyPass(d[e],this._shMrts[e].textures[0],o,1,t,t,this._baseOffset,0);f&&this._renderRotCopyPass(f,this._rotMrt.textures,o,1,t,t,this._baseOffset,0),l.enableScissor(0,s,t,c);try{this._renderRelayoutPass(this._mrt,u.textures,o,0,t,t,0,s);for(let e=0;e<d.length;e++)this._renderShCopyPass(this._shMrts[e],d[e].textures[0],o,0,t,t,0,s);f&&this._renderRotCopyPass(this._rotMrt,f.textures,o,0,t,t,0,s)}finally{l.disableScissor()}}finally{u.dispose();for(let e of d)e.dispose();f?.dispose(),this._quad.material=this._material}}_renderRelayoutPass(e,t,n,r,i=this._textureSize,a=this._textureSize,o=0,s=0){let c=this._copyMaterial;c.setTexture(`uMapTex`,n),c.setTexture(`uSrc0`,t[0]),c.setTexture(`uSrc1`,t[1]),c.setTexture(`uSrc2`,t[2]),c.setTexture(`uSrc3`,t[3]),c.setInt(`uDstWidth`,i),c.setInt(`uSrcWidth`,a),c.setInt(`uUseMap`,r),c.setInt(`uSrcBaseOffset`,o),c.setInt(`uDstBaseRow`,s),this._quad.material=c,e.renderList=[this._quad],e.render()}_createCopyMaterial(){let e=this._shaderLanguage===1,t=new B(gn,this._scene,{vertexSource:e?X:Y,fragmentSource:e?wn:_n},{attributes:[`position`],uniforms:[`uDstWidth`,`uSrcWidth`,`uUseMap`,`uSrcBaseOffset`,`uDstBaseRow`],samplers:[`uMapTex`,`uSrc0`,`uSrc1`,`uSrc2`,`uSrc3`],shaderLanguage:this._shaderLanguage});return t.backFaceCulling=!1,t.disableDepthWrite=!0,t}_renderShCopyPass(e,t,n,r,i=this._textureSize,a=this._textureSize,o=0,s=0){let c=this._shCopyMaterial;c.setTexture(`uMapTex`,n),c.setTexture(`uSrcSh`,t),c.setInt(`uDstWidth`,i),c.setInt(`uSrcWidth`,a),c.setInt(`uUseMap`,r),c.setInt(`uSrcBaseOffset`,o),c.setInt(`uDstBaseRow`,s),this._quad.material=c,e.renderList=[this._quad],e.render()}_createShCopyMaterial(){let e=this._shaderLanguage===1,t=new B(vn,this._scene,{vertexSource:e?X:Y,fragmentSource:e?bn:yn},{attributes:[`position`],uniforms:[`uDstWidth`,`uSrcWidth`,`uUseMap`,`uSrcBaseOffset`,`uDstBaseRow`],samplers:[`uMapTex`,`uSrcSh`],shaderLanguage:this._shaderLanguage});return t.backFaceCulling=!1,t.disableDepthWrite=!0,t}_renderRotCopyPass(e,t,n,r,i=this._textureSize,a=this._textureSize,o=0,s=0){let c=this._rotCopyMaterial;c.setTexture(`uMapTex`,n),c.setTexture(`uSrc0`,t[0]),c.setTexture(`uSrc1`,t[1]),c.setTexture(`uSrc2`,t[2]),c.setInt(`uDstWidth`,i),c.setInt(`uSrcWidth`,a),c.setInt(`uUseMap`,r),c.setInt(`uSrcBaseOffset`,o),c.setInt(`uDstBaseRow`,s),this._quad.material=c,e.renderList=[this._quad],e.render()}_createRotCopyMaterial(){let e=this._shaderLanguage===1,t=new B(xn,this._scene,{vertexSource:e?X:Y,fragmentSource:e?Cn:Sn},{attributes:[`position`],uniforms:[`uDstWidth`,`uSrcWidth`,`uUseMap`,`uSrcBaseOffset`,`uDstBaseRow`],samplers:[`uMapTex`,`uSrc0`,`uSrc1`,`uSrc2`],shaderLanguage:this._shaderLanguage});return t.backFaceCulling=!1,t.disableDepthWrite=!0,t}async readCentersRangeAsync(e,t){if(this._disposed||t<=0||!this.supportsAsyncCentersReadback)return null;let n=this._textureSize,r=this._baseOffset+e,i=Math.floor(r/n),a=Math.ceil((r+t)/n)-i,o=(r-i*n)*4,s=o+t*4,c=this._mrt.textures[0],l=this._scene.getEngine();if(l.isWebGPU){let e=await c.readPixels(0,0,null,!0,!0,0,i,n,a);if(this._disposed||!e)return null;let t=e instanceof Float32Array?e:new Float32Array(e.buffer,e.byteOffset,e.byteLength/4);return t.length>=s?t.subarray(o,s):null}let u=l,d=u._gl,f=c.getInternalTexture()?._hardwareTexture?.underlyingResource;if(!f)return null;let p=new Float32Array(n*a*4);this._readFbo||=d.createFramebuffer();let m=u._currentFramebuffer;d.bindFramebuffer(d.FRAMEBUFFER,this._readFbo),d.framebufferTexture2D(d.FRAMEBUFFER,d.COLOR_ATTACHMENT0,d.TEXTURE_2D,f,0),d.readBuffer(d.COLOR_ATTACHMENT0);let h=u._readPixelsAsync(0,i,n,a,d.RGBA,d.FLOAT,p);return d.bindFramebuffer(d.FRAMEBUFFER,m),m||d.readBuffer(d.BACK),!h||(await h,this._disposed||p.length<s)?null:p.subarray(o,s)}dispose(){if(this._disposed=!0,this._readFbo&&=(this._scene.getEngine()._gl?.deleteFramebuffer(this._readFbo),null),this._quad.dispose(),this._material.dispose(!0,!1),this._shMaterial?.dispose(!0,!1),this._rotMaterial?.dispose(!0,!1),this._copyMaterial?.dispose(!0,!1),this._shCopyMaterial?.dispose(!0,!1),this._rotCopyMaterial?.dispose(!0,!1),this._relayoutMapTexture?.dispose(),this._backupMrt?.dispose(),this._backupMrt=null,this._backupShMrts){for(let e of this._backupShMrts)e.dispose();this._backupShMrts=null}if(this._backupRotMrt?.dispose(),this._backupRotMrt=null,this._ownsMrt&&this._mrt.dispose(),this._ownsShMrts)for(let e of this._shMrts)e.dispose();this._shMrts=[],this._ownsRotMrt&&this._rotMrt?.dispose(),this._rotMrt=null}_createQuad(){let e=new a(`gsWorkBufferQuad`,this._scene),t=new w;return t.positions=[-1,-1,0,3,-1,0,-1,3,0],t.indices=[0,1,2],t.applyToMesh(e),this._scene.removeMesh(e),e}_createMaterial(){let e=this._shaderLanguage===1,t=new B(`gsSogDecode`,this._scene,{vertexSource:e?X:Y,fragmentSource:e?ln:cn},{attributes:[`position`],uniforms:[`sogMeansMin`,`sogMeansMax`,`sogScalesMin`,`sogScalesMax`,`sogSh0Min`,`sogSh0Max`,`uVersion`,`uOffset`,`uSourceOffset`,`uCount`,`uDestWidth`,`uSrcWidth`],samplers:[`sogMeansLTex`,`sogMeansUTex`,`sogScalesTex`,`sogQuatsTex`,`sogSh0Tex`,`sogCodebookTex`],shaderLanguage:this._shaderLanguage});return t.backFaceCulling=!1,t.disableDepthWrite=!0,t}_applyPack(e,t,n){let r=this._material,i=e.meansTextureL.getSize().width;r.setTexture(`sogMeansLTex`,e.meansTextureL),r.setTexture(`sogMeansUTex`,e.meansTextureU),r.setTexture(`sogScalesTex`,e.scalesTexture),r.setTexture(`sogQuatsTex`,e.quatsTexture),r.setTexture(`sogSh0Tex`,e.sh0Texture),r.setTexture(`sogCodebookTex`,e.codebookTexture??e.sh0Texture),r.setVector3(`sogMeansMin`,new d(e.meansMin[0],e.meansMin[1],e.meansMin[2])),r.setVector3(`sogMeansMax`,new d(e.meansMax[0],e.meansMax[1],e.meansMax[2]));let a=e.scalesMin??[0,0,0],o=e.scalesMax??[0,0,0];r.setVector3(`sogScalesMin`,new d(a[0],a[1],a[2])),r.setVector3(`sogScalesMax`,new d(o[0],o[1],o[2]));let s=e.sh0Min??[0,0,0,0],c=e.sh0Max??[0,0,0,0];r.setVector4(`sogSh0Min`,new y(s[0],s[1],s[2],s[3])),r.setVector4(`sogSh0Max`,new y(c[0],c[1],c[2],c[3])),r.setInt(`uVersion`,e.version),r.setInt(`uSourceOffset`,t),r.setInt(`uCount`,n),r.setInt(`uDestWidth`,this._textureSize),r.setInt(`uSrcWidth`,i)}_createShMaterial(){let e=this._shaderLanguage===1,t=new B(pn,this._scene,{vertexSource:e?X:Y,fragmentSource:e?hn:mn},{attributes:[`position`],uniforms:[`sogShnMin`,`sogShnMax`,`uVersion`,`uOffset`,`uSourceOffset`,`uCount`,`uDestWidth`,`uSrcWidth`,`uCoeffs`,`uShTextureIndex`],samplers:[`sogShLabelsTex`,`sogShCentroidsTex`,`sogCodebookTex`],shaderLanguage:this._shaderLanguage});return t.backFaceCulling=!1,t.disableDepthWrite=!0,t}_applyShPack(e,t,n){let r=this._shMaterial,i=!!e.shLabelsTexture&&!!e.shCentroidsTexture,a=e.shLabelsTexture??e.sh0Texture,o=e.shCentroidsTexture??e.sh0Texture;r.setTexture(`sogShLabelsTex`,a),r.setTexture(`sogShCentroidsTex`,o),r.setTexture(`sogCodebookTex`,e.codebookTexture??a),r.setFloat(`sogShnMin`,e.shnMin??0),r.setFloat(`sogShnMax`,e.shnMax??0),r.setInt(`uVersion`,e.version),r.setInt(`uSourceOffset`,t),r.setInt(`uCount`,n),r.setInt(`uDestWidth`,this._textureSize),r.setInt(`uSrcWidth`,a.getSize().width),r.setInt(`uCoeffs`,i?e.shCoeffCount:0)}_createRotMaterial(){let e=this._shaderLanguage===1,t=new B(un,this._scene,{vertexSource:e?X:Y,fragmentSource:e?fn:dn},{attributes:[`position`],uniforms:[`sogScalesMin`,`sogScalesMax`,`uVersion`,`uOffset`,`uSourceOffset`,`uCount`,`uDestWidth`,`uSrcWidth`],samplers:[`sogScalesTex`,`sogQuatsTex`,`sogCodebookTex`],shaderLanguage:this._shaderLanguage});return t.backFaceCulling=!1,t.disableDepthWrite=!0,t}_applyRotPack(e,t,n){let r=this._rotMaterial,i=e.scalesTexture.getSize().width;r.setTexture(`sogScalesTex`,e.scalesTexture),r.setTexture(`sogQuatsTex`,e.quatsTexture),r.setTexture(`sogCodebookTex`,e.codebookTexture??e.scalesTexture);let a=e.scalesMin??[0,0,0],o=e.scalesMax??[0,0,0];r.setVector3(`sogScalesMin`,new d(a[0],a[1],a[2])),r.setVector3(`sogScalesMax`,new d(o[0],o[1],o[2])),r.setInt(`uVersion`,e.version),r.setInt(`uSourceOffset`,t),r.setInt(`uCount`,n),r.setInt(`uDestWidth`,this._textureSize),r.setInt(`uSrcWidth`,i)}},kn=class{constructor(e){this._activeCount=0,this._queue=[],this._pending=new Map,this._groups=new Map,this._disposed=!1,this.maxConcurrent=Math.max(1,e?.maxConcurrent??2),this.maxRetries=Math.max(0,e?.maxRetries??2)}get isIdle(){return this._pending.size===0}async loadFileAsync(e,t){if(this._disposed)throw Error(`GaussianSplattingDownloadManager has been disposed.`);let n=this._pending.get(e),r=!n;n||(n={url:e,consumers:new Set,settled:!1,cancelled:!1,started:!1,slotReleased:!1},this._pending.set(e,n),this._queue.push(n));let i={task:n,groupId:t};if(i.promise=new Promise((e,t)=>{i.resolve=e,i.reject=t}),n.consumers.add(i),t!==void 0){let e=this._groups.get(t);e||(e=new Set,this._groups.set(t,e)),e.add(i)}return r&&this._pump(),await i.promise}cancel(e){let t=this._pending.get(e);t&&this._abort(t,Error(`GaussianSplattingDownloadManager: download cancelled (${e}).`))}cancelGroup(e){let t=this._groups.get(e);if(t)for(let e of Array.from(t))this._cancelConsumer(e,Error(`GaussianSplattingDownloadManager: download cancelled (${e.task.url}).`))}dispose(){if(!this._disposed){this._disposed=!0,this._queue.length=0;for(let e of Array.from(this._pending.values()))this._abort(e,Error(`GaussianSplattingDownloadManager has been disposed.`))}}_abort(e,t){if(e.settled)return;e.cancelled=!0;let n=this._queue.indexOf(e);n!==-1&&this._queue.splice(n,1),e.request?.abort(),e.cancelAttempt?.(t),this._settle(e,e=>e.reject(t)),e.started&&this._releaseSlot(e)}_cancelConsumer(e,t){let n=e.task;n.consumers.has(e)&&(this._removeConsumer(e),e.reject(t),n.consumers.size===0&&this._abort(n,t))}_removeConsumer(e){if(e.task.consumers.delete(e),e.groupId!==void 0){let t=this._groups.get(e.groupId);t?.delete(e),t?.size===0&&this._groups.delete(e.groupId)}}_settle(e,t){if(!e.settled){e.settled=!0,this._pending.get(e.url)===e&&this._pending.delete(e.url);for(let n of e.consumers)this._removeConsumer(n),t(n)}}_releaseSlot(e){e.slotReleased||(e.slotReleased=!0,this._activeCount--,this._pump())}_pump(){for(;!this._disposed&&this._activeCount<this.maxConcurrent&&this._queue.length>0;){let e=this._queue.shift();e.settled||(e.started=!0,this._activeCount++,this._runTaskAsync(e).finally(()=>{this._releaseSlot(e)}))}}async _runTaskAsync(e){let t;for(let n=0;n<=this.maxRetries;n++){if(this._disposed||e.cancelled)return;try{let t=await this._downloadAttemptAsync(e);this._settle(e,e=>e.resolve(t));return}catch(n){if(e.cancelAttempt=void 0,this._disposed||e.cancelled)return;t=n}}this._settle(e,e=>e.reject(t))}async _downloadAttemptAsync(e){return await new Promise((t,n)=>{e.cancelAttempt=n,e.request=N.LoadFile(e.url,e=>t(e),void 0,void 0,!0,(t,r)=>n(r instanceof Error?r:Error(`GaussianSplattingDownloadManager: failed to load ${e.url}.`)))})}},An=class{constructor(){this._offset=0,this._size=0,this._free=!0,this._prev=null,this._next=null,this._prevFree=null,this._nextFree=null,this._bucket=-1}get offset(){return this._offset}get size(){return this._size}},jn=class{constructor(e=0,t=1.1){if(this._headAll=null,this._tailAll=null,this._freeBucketHeads=[],this._pool=[],this._capacity=0,this._usedSize=0,this._freeSize=0,this._freeRegionCount=0,this._growMultiplier=t,e>0){this._capacity=e,this._freeSize=e;let t=this._obtain(0,e,!0);this._headAll=t,this._tailAll=t,this._addToBucket(t)}}get capacity(){return this._capacity}get usedSize(){return this._usedSize}get freeSize(){return this._freeSize}get fragmentation(){return this._freeSize>0?1-1/this._freeRegionCount:0}allocate(e){if(e<=0)return null;let t=this._findFreeBlock(e);if(!t)return null;if(this._usedSize+=e,this._freeSize-=e,t._size===e)return t._free=!1,this._removeFromBucket(t),t;let n=this._obtain(t._offset,e,!1);return t._offset+=e,t._size-=e,this._rebucket(t),this._insertAfterInMainList(n,t._prev),n}free(e){if(!e||e._free)return;e._free=!0,this._usedSize-=e._size,this._freeSize+=e._size;let t=e._prev,n=e._next,r=t&&t._free,i=n&&n._free;r&&i?(t._size+=e._size+n._size,this._removeFromMainList(e),this._removeFromMainList(n),this._removeFromBucket(n),this._release(e),this._release(n),this._rebucket(t)):r?(t._size+=e._size,this._removeFromMainList(e),this._release(e),this._rebucket(t)):(i&&(e._size+=n._size,this._removeFromMainList(n),this._removeFromBucket(n),this._release(n)),this._addToBucket(e))}grow(e){if(e<=this._capacity)return;let t=e-this._capacity;if(this._capacity=e,this._freeSize+=t,this._tailAll&&this._tailAll._free)this._tailAll._size+=t,this._rebucket(this._tailAll);else{let e=this._obtain(this._capacity-t,t,!0);this._insertAfterInMainList(e,this._tailAll),this._addToBucket(e)}}defrag(e=0,t=new Set){return t.clear(),this._freeRegionCount===0||(e===0?this._defragFull(t):this._defragIncremental(e,t)),t}updateAllocation(e,t){for(let t=0;t<e.length;t++)this.free(e[t]);for(let e=0;e<t.length;e++){let n=t[e],r=this.allocate(n);if(r)t[e]=r;else{let r=n;for(let n=e+1;n<t.length;n++)r+=t[n];let i=this._usedSize+r,a=Math.ceil(i*this._growMultiplier);a>this._capacity&&this.grow(a),this.defrag(0);for(let n=e;n<t.length;n++)t[n]=this.allocate(t[n]);return!0}}return!1}_bucketFor(e){return 31-Math.clz32(e)}_addToBucket(e){let t=this._bucketFor(e._size);for(e._bucket=t;t>=this._freeBucketHeads.length;)this._freeBucketHeads.push(null);e._prevFree=null,e._nextFree=this._freeBucketHeads[t],this._freeBucketHeads[t]&&(this._freeBucketHeads[t]._prevFree=e),this._freeBucketHeads[t]=e,this._freeRegionCount++}_removeFromBucket(e){let t=e._bucket;e._prevFree?e._prevFree._nextFree=e._nextFree:this._freeBucketHeads[t]=e._nextFree,e._nextFree&&(e._nextFree._prevFree=e._prevFree),e._prevFree=null,e._nextFree=null,e._bucket=-1,this._freeRegionCount--}_rebucket(e){this._bucketFor(e._size)!==e._bucket&&(this._removeFromBucket(e),this._addToBucket(e))}_obtain(e,t,n){let r=this._pool.length>0?this._pool.pop():new An;return r._offset=e,r._size=t,r._free=n,r._prev=null,r._next=null,r._prevFree=null,r._nextFree=null,r._bucket=-1,r}_release(e){e._prev=null,e._next=null,e._prevFree=null,e._nextFree=null,e._bucket=-1,this._pool.push(e)}_insertAfterInMainList(e,t){t===null?(e._prev=null,e._next=this._headAll,this._headAll&&(this._headAll._prev=e),this._headAll=e,this._tailAll||=e):(e._prev=t,e._next=t._next,t._next&&(t._next._prev=e),t._next=e,this._tailAll===t&&(this._tailAll=e))}_removeFromMainList(e){e._prev?e._prev._next=e._next:this._headAll=e._next,e._next?e._next._prev=e._prev:this._tailAll=e._prev,e._prev=null,e._next=null}_findFreeBlock(e){let t=this._bucketFor(e),n=this._freeBucketHeads.length;if(t<n){let n=null,r=this._freeBucketHeads[t];for(;r&&!(r._size>=e&&(!n||r._size<n._size)&&(n=r,r._size===e));)r=r._nextFree;if(n)return n}for(let e=t+1;e<n;e++)if(this._freeBucketHeads[e])return this._freeBucketHeads[e];return null}_defragFull(e){for(let e=0;e<this._freeBucketHeads.length;e++){let t=this._freeBucketHeads[e];for(;t;){let e=t._nextFree;this._removeFromMainList(t),t._prevFree=null,t._nextFree=null,t._bucket=-1,this._pool.push(t),t=e}this._freeBucketHeads[e]=null}this._freeRegionCount=0;let t=0,n=this._headAll;for(;n;)n._offset!==t&&(n._offset=t,e.add(n)),t+=n._size,n=n._next;let r=this._capacity-t;if(r>0){let e=this._obtain(t,r,!0);this._insertAfterInMainList(e,this._tailAll),this._addToBucket(e)}}_defragIncremental(e,t){let n=Math.ceil(e/2),r=e-n;for(let e=0;e<n;e++){let e=this._tailAll;for(;e&&e._free;)e=e._prev;if(!e)break;let n=this._findFreeBlock(e._size);if(!n||n._offset>=e._offset)break;this._moveBlock(e,n),t.add(e)}let i=this._headAll;for(let e=0;e<r&&i;){let n=i._next;if(i._free&&n&&!n._free){let r=n,a=i;r._offset=a._offset,a._offset=r._offset+r._size;let o=a._prev,s=r._next;if(r._prev=o,r._next=a,a._prev=r,a._next=s,o?o._next=r:this._headAll=r,s?s._prev=a:this._tailAll=a,a._next&&a._next._free){let e=a._next;a._size+=e._size,this._removeFromMainList(e),this._removeFromBucket(e),this._release(e),this._rebucket(a)}t.add(r),e++,i=a._next}else i=n}}_moveBlock(e,t){let n=e._size,r=t._offset,i=e._prev;this._removeFromMainList(e);let a=this._obtain(e._offset,n,!0);if(this._insertAfterInMainList(a,i),this._addToBucket(a),a._next&&a._next._free){let e=a._next;a._size+=e._size,this._removeFromMainList(e),this._removeFromBucket(e),this._release(e),this._rebucket(a)}if(a._prev&&a._prev._free){let e=a._prev;e._size+=a._size,this._removeFromMainList(a),this._removeFromBucket(a),this._release(a),this._rebucket(e)}if(e._offset=r,t._size===n){let n=t._prev;this._removeFromMainList(t),this._removeFromBucket(t),this._release(t),this._insertAfterInMainList(e,n)}else t._offset+=n,t._size-=n,this._rebucket(t),this._insertAfterInMainList(e,t._prev)}},Mn=class{constructor(e,t,n){this._blocks=new Map,this._cooldown=new Map,this._pinned=new Set,this._allocator=new jn(e),this._cooldownFrames=Math.max(0,t),this._onEvict=n}get capacity(){return this._allocator.capacity}get residentCount(){return this._blocks.size}get freeSize(){return this._allocator.freeSize}has(e){return this._blocks.has(e)}offset(e){return this._blocks.get(e)?.offset}allocate(e,t){let n=this._blocks.get(e);if(n)return n.offset;let r=this._allocator.allocate(t);return!r&&(this._evictAllCooled(),r=this._allocator.allocate(t),!r)?null:(this._blocks.set(e,r),r.offset)}pin(e,t){let n=this.allocate(e,t);return n!==null&&this._pinned.add(e),n}free(e){if(this._pinned.has(e))return;let t=this._blocks.get(e);t&&(this._allocator.free(t),this._blocks.delete(e),this._cooldown.delete(e))}compact(){let e=new Map;for(let[t,n]of Array.from(this._blocks))e.set(t,n.offset);this._allocator.defrag(0);let t=[];for(let[n,r]of Array.from(this._blocks)){let i=e.get(n);i!==r.offset&&t.push({file:n,oldOffset:i,newOffset:r.offset,count:r.size})}return t}getResidentBlocks(){let e=[];for(let[t,n]of Array.from(this._blocks))e.push({file:t,offset:n.offset,count:n.size});return e}scheduleEviction(e){!this._pinned.has(e)&&this._blocks.has(e)&&this._cooldown.set(e,this._cooldownFrames)}cancelEviction(e){this._cooldown.delete(e)}tick(){if(this._cooldown.size===0)return[];let e=[];for(let[t,n]of Array.from(this._cooldown))n<=1?e.push(t):this._cooldown.set(t,n-1);for(let t of e)this._evict(t);return e}dispose(){this._blocks.clear(),this._cooldown.clear(),this._pinned.clear()}_evictAllCooled(){let e=Array.from(this._cooldown.keys());for(let t of e)this._evict(t)}_evict(e){let t=this._blocks.get(e);t&&(this._allocator.free(t),this._blocks.delete(e)),this._cooldown.delete(e),this._onEvict(e)}},Nn=`gaussianSplattingDepthPixelShader`,Pn=`precision highp float;varying vec2 vPosition;varying vec4 vColor;
#ifdef DEPTH_RENDER
varying float vDepthMetric;
#endif
void main(void) {float A=-dot(vPosition,vPosition);
#if (defined(SM_SOFTTRANSPARENTSHADOW) && SM_SOFTTRANSPARENTSHADOW==1) || (defined(DEPTH_RENDER) && defined(ALPHA_BLENDED_DEPTH))
float alpha=min(1.0,exp(A)*vColor.a);if (A<-4.)
discard;
#else
if (A<-vColor.a)
discard;
#endif
#ifdef DEPTH_RENDER
float opacity=1.0;
#ifdef ALPHA_BLENDED_DEPTH
opacity=alpha;
#endif
gl_FragColor=vec4(vDepthMetric,0.0,0.0,opacity);
#endif
}`;s.ShadersStore[Nn]||(s.ShadersStore[Nn]=Pn);var Fn=`gaussianSplattingDepthVertexShader`,In=`#include<__decl__gaussianSplattingVertex>
uniform vec2 invViewport;uniform vec2 dataTextureSize;uniform vec2 focal;uniform float kernelSize;uniform float minPixelSize;uniform float alpha;uniform sampler2D covariancesATexture;uniform sampler2D covariancesBTexture;uniform sampler2D centersTexture;uniform sampler2D colorsTexture;
#if IS_COMPOUND
uniform mat4 partWorld[MAX_PART_COUNT];uniform float partVisibility[MAX_PART_COUNT];uniform sampler2D partIndicesTexture;
#endif
varying vec2 vPosition;varying vec4 vColor;
#include<gaussianSplatting>
#ifdef DEPTH_RENDER
uniform vec2 depthValues;varying float vDepthMetric;
#endif
void main(void) {float splatIndex=getSplatIndex(int(position.z+0.5));Splat splat=readSplat(splatIndex);vec3 covA=splat.covA.xyz;vec3 covB=vec3(splat.covA.w,splat.covB.xy);
#if IS_COMPOUND
mat4 splatWorld=getPartWorld(splat.partIndex);
#else
mat4 splatWorld=world;
#endif
vec4 worldPosGS=splatWorld*vec4(splat.center.xyz,1.0);vPosition=position.xy;vColor=splat.color;vColor.w*=alpha;
#if IS_COMPOUND
vColor.w*=partVisibility[splat.partIndex];
#endif
gl_Position=gaussianSplatting(position.xy,worldPosGS.xyz,vec2(1.,1.),covA,covB,splatWorld,view,projection);
#ifdef DEPTH_RENDER
#ifdef USE_REVERSE_DEPTHBUFFER
vDepthMetric=((-gl_Position.z+depthValues.x)/(depthValues.y));
#else
vDepthMetric=((gl_Position.z+depthValues.x)/(depthValues.y));
#endif
#endif
}`;s.ShadersStore[Fn]||(s.ShadersStore[Fn]=In);var Ln=[me,ge,_e,pe,he];for(let e of Ln)s.IncludesShadersStore[e.name]||(s.IncludesShadersStore[e.name]=e.shader);var Rn=`gaussianSplattingDepthPixelShader`,zn=`#include<gaussianSplattingFragmentDeclaration>
varying vPosition: vec2f;varying vColor: vec4f;
#ifdef DEPTH_RENDER
varying vDepthMetric: f32;
#endif
fn checkDiscard(inPosition: vec2f,inColor: vec4f)->vec4f {var A : f32=-dot(inPosition,inPosition);var alpha : f32=min(1.0,exp(A)*inColor.a);
#if (defined(SM_SOFTTRANSPARENTSHADOW) && SM_SOFTTRANSPARENTSHADOW==1) || (defined(DEPTH_RENDER) && defined(ALPHA_BLENDED_DEPTH))
if (A<-4.) {discard;}
#else
if (A<-inColor.a) {discard;}
#endif
#ifdef DEPTH_RENDER
var opacity : f32=1.0;
#ifdef ALPHA_BLENDED_DEPTH
opacity=alpha;
#endif
return vec4f(fragmentInputs.vDepthMetric,0.0,0.0,opacity);
#else
return vec4f(inColor.rgb,alpha);
#endif
}
#define CUSTOM_FRAGMENT_DEFINITIONS
@fragment
fn main(input: FragmentInputs)->FragmentOutputs {fragmentOutputs.color=checkDiscard(fragmentInputs.vPosition,fragmentInputs.vColor);
#if (defined(SM_SOFTTRANSPARENTSHADOW) && SM_SOFTTRANSPARENTSHADOW==1) || (defined(DEPTH_RENDER) && defined(ALPHA_BLENDED_DEPTH))
var alpha : f32=fragmentOutputs.color.a;
#endif
}
`;s.ShadersStoreWGSL[Rn]||(s.ShadersStoreWGSL[Rn]=zn);var Bn=[ve,ye,be];for(let e of Bn)s.IncludesShadersStoreWGSL[e.name]||(s.IncludesShadersStoreWGSL[e.name]=e.shader);var Vn=`gaussianSplattingDepthVertexShader`,Hn=`#include<sceneUboDeclaration>
#include<meshUboDeclaration>
attribute splatIndex0: vec4f;attribute splatIndex1: vec4f;attribute splatIndex2: vec4f;attribute splatIndex3: vec4f;attribute position: vec3f;uniform invViewport: vec2f;uniform dataTextureSize: vec2f;uniform focal: vec2f;uniform kernelSize: f32;uniform minPixelSize: f32;uniform alpha: f32;var covariancesATexture: texture_2d<f32>;var covariancesBTexture: texture_2d<f32>;var centersTexture: texture_2d<f32>;var colorsTexture: texture_2d<f32>;
#if IS_COMPOUND
uniform partWorld: array<mat4x4<f32>,MAX_PART_COUNT>;uniform partVisibility: array<f32,MAX_PART_COUNT>;var partIndicesTexture: texture_2d<f32>;
#endif
varying vPosition: vec2f;varying vColor: vec4f;
#ifdef DEPTH_RENDER
uniform depthValues: vec2f;varying vDepthMetric: f32;
#endif
#include<gaussianSplatting>
@vertex
fn main(input : VertexInputs)->FragmentInputs {let splatIndex: f32=getSplatIndex(i32(vertexInputs.position.z+0.5),vertexInputs.splatIndex0,vertexInputs.splatIndex1,vertexInputs.splatIndex2,vertexInputs.splatIndex3);var splat: Splat=readSplat(splatIndex,uniforms.dataTextureSize);var covA: vec3f=splat.covA.xyz;var covB: vec3f=vec3f(splat.covA.w,splat.covB.xy);
#if IS_COMPOUND
let splatWorld: mat4x4f=getPartWorld(splat.partIndex);
#else
let splatWorld: mat4x4f=mesh.world;
#endif
let worldPos: vec4f=splatWorld*vec4f(splat.center.xyz,1.0);vertexOutputs.vPosition=vertexInputs.position.xy;vertexOutputs.vColor=splat.color;vertexOutputs.vColor.w*=uniforms.alpha;
#if IS_COMPOUND
vertexOutputs.vColor.w*=uniforms.partVisibility[splat.partIndex];
#endif
vertexOutputs.position=gaussianSplatting(vertexInputs.position.xy,worldPos.xyz,vec2f(1.0,1.0),covA,covB,splatWorld,scene.view,scene.projection,uniforms.focal,uniforms.invViewport,uniforms.kernelSize,uniforms.minPixelSize);
#ifdef DEPTH_RENDER
#ifdef USE_REVERSE_DEPTHBUFFER
vertexOutputs.vDepthMetric=((-vertexOutputs.position.z+uniforms.depthValues.x)/(uniforms.depthValues.y));
#else
vertexOutputs.vDepthMetric=((vertexOutputs.position.z+uniforms.depthValues.x)/(uniforms.depthValues.y));
#endif
#endif
}`;s.ShadersStoreWGSL[Vn]||(s.ShadersStoreWGSL[Vn]=Hn);var Un=[xe,Se,le,ue];for(let e of Un)s.IncludesShadersStoreWGSL[e.name]||(s.IncludesShadersStoreWGSL[e.name]=e.shader);oe();function Wn(e,t,n,r,i){if(!Number.isSafeInteger(r)||r<0||!Number.isSafeInteger(i)||i<r)throw RangeError(`Invalid residency page ID range.`);let a=new Map,o=new Set,s=[],c=new Set;for(let i of e){if(c.has(i))continue;c.add(i);let e=i.file;if(!Number.isSafeInteger(e)||e<0||e>=r){o.has(e)||(o.add(e),s.push(e));continue}if(n.has(e))continue;let l=t.get(e);if(l===void 0)continue;if(!Number.isSafeInteger(l)||l<0||!Number.isSafeInteger(i.offset)||i.offset<0||!Number.isSafeInteger(i.count)||i.count<0||i.offset+i.count>l){o.has(e)||(o.add(e),s.push(e));continue}if(i.count===0)continue;let u=a.get(e);u||(u=[],a.set(e,u)),u.push(i)}let l=[];for(let[e,t]of a){if(o.has(e))continue;t.sort((e,t)=>e.offset-t.offset||e.count-t.count);let n;for(let r of t)if(n&&r.offset<n.source.offset+n.source.count)n.source={file:e,offset:n.source.offset,count:Math.max(n.source.offset+n.source.count,r.offset+r.count)-n.source.offset},n.entries.push(r);else{let t=i+l.length;if(!Number.isSafeInteger(t))throw RangeError(`Residency page ID overflow.`);n={id:t,source:{file:e,offset:r.offset,count:r.count},entries:[r]},l.push(n)}}return{pages:l,invalidFiles:s}}var Gn=.1,Z=new WeakMap,Kn=new WeakMap,qn=null,Jn=Math.tan(22.5*Math.PI/180),Yn=-2,Q=-1,Xn=32,Zn=52,Qn=4,$n=5,er=32,tr=512,nr=256,rr=new p,ir=new d,ar=new d,or=new d,sr=new d(0,0,1),cr=[[0,1],[1,2],[2,3],[3,0],[4,5],[5,6],[6,7],[7,4],[0,4],[1,5],[2,6],[3,7]],lr=cr.length*2,ur=[new f(1,.2,.2,1),new f(1,.6,.1,1),new f(1,1,.2,1),new f(.3,1,.3,1),new f(.2,1,1,1),new f(.4,.5,1,1),new f(.9,.4,1,1),new f(1,1,1,1)],dr=class e extends R{static IsLODMetadata(e){if(typeof e!=`object`||!e)return!1;let t=e;return typeof t.lodLevels==`number`&&Array.isArray(t.filenames)&&typeof t.tree==`object`&&t.tree!==null}constructor(t,r,i,a,o={}){let s=e._NormalizeResidentLimit(o.maxResidentSplats??0,`maxResidentSplats`,!0),c=e._NormalizeResidentLimit(o.memoryBudgetMb??0,`memoryBudgetMb`,!1);if(o.rangePack&&!o.rangeResidency)throw Error(`GaussianSplattingStream: rangePack requires rangeResidency.`);super(t,null,a,!1),this._leafNodes=[],this._lod0SplatCount=Object.freeze({status:`pending`}),this._lodBaseDistance=5,this._lodMultiplier=3,this._lodBehindPenalty=1,this._lodRangeMin=0,this._maxDecodesPerFrame=1,this._lodCooldownFrames=10,this._lodUpdateInterval=4,this._lodUpdateDistance=.5,this._maxDetailLod=0,this._lodPixelThreshold=1,this._hostBudgetAllocation=null,this._frustumCulling=!0,this._frustumPlanes=[new n(0,0,0,0),new n(0,0,0,0),new n(0,0,0,0),new n(0,0,0,0),new n(0,0,0,0),new n(0,0,0,0)],this._cullCameraViewProj=new p,this._cullViewProj=new p,this._frustumScratch=[],this._workBuffer=null,this._streamShDegree=0,this._shTextureCount=0,this._needsRotationScale=!1,this._useGpuPositionReadback=!1,this._readbackCandidate=!1,this._readbackProbed=!1,this._residency=null,this._fileCounts=new Map,this._fileMeta=new Map,this._residencyPages=new Map,this._splitPacks=new Map,this._nextPageId=0,this._rangeSourcePack=null,this._activeRangeSource=null,this._rangeSourcePackLoads=0,this._rangeSourcePackReuses=0,this._rangeSplitPackLoads=0,this._baseFileIds=new Set,this._decodedFiles=new Set,this._loadingFiles=new Set,this._decodeQueue=[],this._fileRefs=new Map,this._cancelledDecodes=new Set,this._evictionEnabled=!1,this._residentBudget=0,this._minimumResidentSplats=0,this._maxResidentSplats=0,this._memoryBudgetMb=0,this._evictionCooldownFrames=100,this._decodeGate=Promise.resolve(),this._relayoutOldOffsets=new Map,this._relayoutSrcIndex=null,this._environmentRange=null,this._environmentFiles=null,this._antialiasingMaterial=null,this._antialiasedFiles=new Set,this._activeFileIds=new Set,this._materialObserver=null,this._materialObserverTarget=null,this._partCountObserver=null,this._staticPartState=0,this._partCountUnsub=null,this._lodObserver=null,this._baseLayerReady=!1,this._metadataReady=!1,this._framesSinceLodUpdate=0,this._lastLodCamPositions=[],this._lastLodSignature=``,this._forceLodUpdate=!1,this._boundsMin=new d(Number.MAX_VALUE,Number.MAX_VALUE,Number.MAX_VALUE),this._boundsMax=new d(-Number.MAX_VALUE,-Number.MAX_VALUE,-Number.MAX_VALUE),this._debugDisplay=!1,this._debugLodSource=`optimal`,this._debugMesh=null,this._debugObserver=null,this._debugColorData=null,this._debugSignature=0,this._disposed=!1,this._hostCompound=null,this._host=null,this._positionBase=0,this._unsubBeforeRebuild=null,this._unsubAfterRebuild=null,this._hostUnsubRemove=null,this._hostUnsubDispose=null,this._partReleasedByHost=!1,this._positionSnapshot=null,this._partReadyPromise=null,this._partReadyResolve=null,this._partReadyReject=null,this._partReadySettled=!1,this._metadata=o.rangeResidency?e._CloneLodMetadata(r):r,this._nextPageId=r.filenames.length,this._rootUrl=i,this._streamOptions=o,this._hostCompound=o.hostCompound??null,this._decodeSh=o.decodeSh??!0,this._needsRotationScale=o.needsRotationScale??!1;let u=Math.max(0,r.lodLevels-1);if(this._lodRangeMax=u,o.lodBaseDistance!==void 0&&(this._lodBaseDistance=Math.max(.1,o.lodBaseDistance)),o.lodMultiplier!==void 0&&(this._lodMultiplier=Math.max(1.2,o.lodMultiplier)),o.lodBehindPenalty!==void 0&&(this._lodBehindPenalty=Math.max(1,o.lodBehindPenalty)),o.lodRangeMin!==void 0&&(this._lodRangeMin=Math.max(0,Math.min(o.lodRangeMin,u))),o.lodRangeMax!==void 0&&(this._lodRangeMax=Math.max(this._lodRangeMin,Math.min(o.lodRangeMax,u))),o.maxDecodesPerFrame!==void 0&&(this._maxDecodesPerFrame=Math.max(1,o.maxDecodesPerFrame)),o.lodCooldownFrames!==void 0&&(this._lodCooldownFrames=Math.max(0,o.lodCooldownFrames)),o.lodUpdateInterval!==void 0&&(this._lodUpdateInterval=Math.max(1,o.lodUpdateInterval)),o.lodUpdateDistance!==void 0&&(this._lodUpdateDistance=Math.max(0,o.lodUpdateDistance)),o.maxDetailLod!==void 0&&(this._maxDetailLod=Math.max(0,Math.floor(o.maxDetailLod))),this._splatBudget=this._resolveSplatBudget(o.splatBudget),o.frustumCulling!==void 0&&(this._frustumCulling=o.frustumCulling),o.debugLodSource&&(this._debugLodSource=o.debugLodSource),o.evictionCooldownFrames!==void 0&&(this._evictionCooldownFrames=Math.max(0,Math.floor(o.evictionCooldownFrames))),this._maxResidentSplats=s,this._memoryBudgetMb=c,this._downloadManager=new kn({maxConcurrent:o.maxConcurrentDownloads,maxRetries:o.maxDownloadRetries}),!this._hostCompound)this.scaling.y*=-1,this.rotation.x=-Math.PI/2;else{this.setEnabled(!1),this.isPickable=!1,this.doNotSerialize=!0,this._partReadyPromise=new Promise((e,t)=>{this._partReadyResolve=e,this._partReadyReject=t}),this._partReadyPromise.catch(()=>{});let e=this._hostCompound.onDisposeObservable.add(()=>{this._disposed||(this._partReleasedByHost=!0,this.dispose())});this._hostUnsubDispose=()=>this._hostCompound.onDisposeObservable.remove(e)}this._collectLodEntries(this._metadata.tree),o.debugDisplay&&(this.debugDisplay=!0),this._streamAllAsync().then(()=>{let e=this._partReadySettled;this._rejectPartReady(`GaussianSplattingStream: stream produced no splats.`),!e&&this._hostCompound&&!this._disposed&&this._disposeAndReclaim()},e=>{this._lod0SplatCount=Object.freeze({status:`unavailable`}),l.Error(`GaussianSplattingStream: streaming failed: `+(e?.message??e)),this._rejectPartReady(`GaussianSplattingStream: streaming failed: `+(e?.message??e)),this._disposed||this._disposeAndReclaim()})}getClassName(){return`GaussianSplattingStream`}isReady(e=!1){return this._hostCompound?!0:super.isReady(e)}get streamingPartProxy(){return this._host?.proxy??null}async whenPartReadyAsync(){await(this._partReadyPromise??Promise.resolve())}_resolvePartReady(){this._partReadySettled||(this._partReadySettled=!0,this._partReadyResolve?.())}_rejectPartReady(e){this._partReadySettled||(this._partReadySettled=!0,this._partReadyReject?.(Error(e)))}async whenSettledAsync(e=3){if(this._disposed)return;this._forceLodUpdate=!0;let t=Math.max(1,e),n=this._scene,r=0,i=()=>this._isLoadingIdle()&&this._sinkIsDepthSortSettled?++r>=t:(r=0,!1);if(n.getEngine().activeRenderLoops.length>0){await new Promise(e=>{let t=null;t=n.onAfterRenderObservable.add(()=>{(this._disposed||i())&&(t&&=(n.onAfterRenderObservable.remove(t),null),e())})});return}let a=n.getEngine(),o=globalThis.requestAnimationFrame;for(;!this._disposed;){if(a.beginFrame(),n.render(),a.endFrame(),i())return;await new Promise(e=>{typeof o==`function`?o(()=>e()):setTimeout(e,16)})}}_isLoadingIdle(){return this._baseLayerReady&&this._metadataReady&&this._decodeQueue.length===0&&this._loadingFiles.size===0&&this._downloadManager.isIdle}get maxDetailLod(){return this._maxDetailLod}set maxDetailLod(e){let t=Math.max(0,Math.floor(e));this._maxDetailLod!==t&&(this._maxDetailLod=t,this._forceLodUpdate=!0)}get splatBudget(){return this._splatBudget}set splatBudget(e){let t=e>0?Math.floor(e):0;t!==this._splatBudget&&(this._splatBudget=t,this._forceLodUpdate=!0)}get effectiveSplatBudget(){return this._effectiveSplatBudget()}get residentSplatBudget(){return this._residentBudget}get minimumResidentSplats(){return this._minimumResidentSplats}get lod0SplatCount(){return this._lod0SplatCount}getSourceRange(e){return this._residencyPages.get(e)??null}isSplitPage(e){return this._splitPacks.has(e)}cancelRangeLoads(e,t=[]){let n=new Set;for(let t of e){let e=this._residencyPages.get(t);e&&this._loadingFiles.has(t)&&(this._cancelledDecodes.add(t),this._splitPacks.has(t)?this._downloadManager.cancelGroup(t):n.add(e.file))}if(n.size!==0){for(let e of t)n.delete(e);for(let e of this._loadingFiles){if(this._cancelledDecodes.has(e)||this._splitPacks.has(e))continue;let t=this._residencyPages.get(e);t&&n.delete(t.file)}for(let e of n)this._downloadManager.cancelGroup(e)}}get rangeResidencyStats(){return{enabled:this._streamOptions.rangeResidency===!0,pages:this._residencyPages.size,sourcePackLoads:this._rangeSourcePackLoads,sourcePackReuses:this._rangeSourcePackReuses,splitPackLoads:this._rangeSplitPackLoads,cachedSourceSplats:this._rangeSourcePack?.pack.splatCount??0}}_resolveSplatBudget(e){return e===void 0?0:e===`auto`?this._computeDefaultSplatBudget():e>0?Math.floor(e):0}_computeDefaultSplatBudget(){return this._scene.getEngine().hostInformation?.isMobile?typeof navigator<`u`&&navigator.userAgent&&/iPad|iPhone|iPod/.test(navigator.userAgent)?15e5:1e6:25e5}_effectiveSplatBudget(){if(this._hostBudgetAllocation!==null){let e=Math.max(1,this._hostBudgetAllocation);return this._residentBudget>0?Math.min(e,this._residentBudget):e}return this._splatBudget<=0?0:this._residentBudget>0?Math.min(this._splatBudget,this._residentBudget):this._splatBudget}_splatBudgetEnabled(){return this._effectiveSplatBudget()>0}getBudgetDemand(){if(!this._baseLayerReady)return 0;let e=this._environmentSplatCount();for(let t of this._leafNodes){let n=t.optimalLod??t.baseLod;e+=this._countAtLevel(t,this._cappedLevelForNode(t,n))}return e}setBudgetAllocation(e){if(e===null){this._hostBudgetAllocation!==null&&(this._hostBudgetAllocation=null,this._forceLodUpdate=!0);return}let t=this._hostBudgetAllocation;this._hostBudgetAllocation=e,(t===null||e!==t)&&(this._forceLodUpdate=!0)}get maxLodLevel(){return Math.max(0,this._metadata.lodLevels-1)}get frustumCulling(){return this._frustumCulling}set frustumCulling(e){this._frustumCulling!==e&&(this._frustumCulling=e,this._forceLodUpdate=!0)}get debugDisplay(){return this._debugDisplay}set debugDisplay(e){this._debugDisplay!==e&&(this._debugDisplay=e,e?this._refreshDebugDisplay():this._clearDebugDisplay())}get debugLodSource(){return this._debugLodSource}set debugLodSource(e){this._debugLodSource!==e&&(this._debugLodSource=e,this._debugDisplay&&this._refreshDebugDisplay())}dispose(e){this._disposed||(this._disposed=!0,this._releaseAntialiasing(),this._rejectPartReady(`GaussianSplattingStream: disposed before the part was ready.`),this._unsubBeforeRebuild?.(),this._unsubAfterRebuild?.(),this._unsubBeforeRebuild=null,this._unsubAfterRebuild=null,this._hostUnsubRemove?.(),this._hostUnsubDispose?.(),this._hostUnsubRemove=null,this._hostUnsubDispose=null,this._hostCompound&&!this._hostCompound.isDisposed()&&this._hostCompound.unregisterLodBudgetParticipant(this),this._host&&this._hostCompound&&!this._partReleasedByHost&&!this._hostCompound.isDisposed()&&this._hostCompound.removePart(this._host.partIndex),this._host=null,this._lodObserver&&=(this._scene.onBeforeRenderObservable.remove(this._lodObserver),null),this._clearDebugDisplay(),this._downloadManager.dispose(),this._disposeRangeSourcePack(),this._splitPacks.clear(),this._residencyPages.clear(),this._residency?.dispose(),this._residency=null,this._workBuffer?.dispose(),this._workBuffer=null,super.dispose(e))}_updateAntialiasing(){if(this._disposed)return;let t=this._hostCompound??this;if(!this._materialObserver&&t.onMaterialChangedObservable&&(this._materialObserverTarget=t,this._materialObserver=t.onMaterialChangedObservable.add(()=>{this._releaseAntialiasingVote(),this._updateAntialiasing()})),this._hostCompound&&!this._partCountObserver&&this._hostCompound.onPartCountChangedObservable){let e=this._hostCompound,t=e.onPartCountChangedObservable.add(()=>this._updateAntialiasing());this._partCountObserver=t,this._partCountUnsub=()=>e.onPartCountChangedObservable.remove(t)}this._staticPartState=this._scanVisibleStaticParts();let n=!!(this._staticPartState&4),r=!!(this._staticPartState&1),i=!!(this._staticPartState&2);for(let e of this._activeFileIds){if(n)break;this._antialiasedFiles.has(e)?i=!0:r=!0}let a=t.material;if(!a||!(`kernelSize`in a)||!(`compensation`in a)||!i&&!r){this._releaseAntialiasingVote();return}this._antialiasingMaterial&&this._antialiasingMaterial!==a&&this._releaseAntialiasingVote();let o=Z.get(a);o||(o={votes:new Map,kernel:null,kernelSet:0,compensation:null,compensationSet:!1},Z.set(a,o)),o.votes.set(this,{antialiased:i,plain:r,mixedAsAntialiased:this._streamOptions.mixedAntialiasing===`antialiased`}),this._antialiasingMaterial=a,e._EvaluateAntialiasing(a,o)}_reserveHostedPart(e,t){let n=this._hostCompound;qn=n;try{return n.reserveStreamingPart(e,t,this.name+`_part`,this._shTextureCount,this._streamShDegree,this._needsRotationScale)}finally{qn=null}}_registerHostedPart(){if(!this._hostCompound)return;let e=Kn.get(this._hostCompound);e||(e=[],Kn.set(this._hostCompound,e)),e.indexOf(this)===-1&&e.push(this)}_scanVisibleStaticParts(){let e=this._hostCompound;if(!e||typeof e.getPartVisibility!=`function`)return 0;let t=Kn.get(e),n=qn===e?e.partCount-1:e.partCount,r=0;this._host&&this._host.partIndex<n&&!(e.getPartVisibility(this._host.partIndex)>0)&&(r|=4);for(let i=0;i<n;i++){let n=!1;if(t){for(let e=0;e<t.length;e++)if(t[e]._host?.partIndex===i){n=!0;break}}!n&&e.getPartVisibility(i)>0&&(r|=e.getPartAntialiased(i)?2:1)}return r}_markAntialiased(e){this._antialiasedFiles.add(e),this._updateAntialiasing()}_unmarkAntialiased(e){this._antialiasedFiles.delete(e)&&this._updateAntialiasing()}_releaseAntialiasing(){if(this._materialObserver&&this._materialObserverTarget?.onMaterialChangedObservable.remove(this._materialObserver),this._materialObserver=null,this._materialObserverTarget=null,this._partCountUnsub?.(),this._partCountUnsub=null,this._partCountObserver=null,this._hostCompound){let e=Kn.get(this._hostCompound),t=e?e.indexOf(this):-1;e&&t!==-1&&e.splice(t,1)}this._antialiasedFiles.clear(),this._releaseAntialiasingVote()}_releaseAntialiasingVote(){let t=this._antialiasingMaterial;this._antialiasingMaterial=null;let n=t&&Z.get(t);t&&n&&(n.votes.delete(this),e._EvaluateAntialiasing(t,n),n.votes.size===0&&Z.delete(t))}static _EvaluateAntialiasing(e,t){let n=!1,r=!1,i=!1;for(let e of t.votes.values())n||=e.antialiased,r||=e.plain,i||=e.mixedAsAntialiased;let a=n&&(!r||i)?1:n&&r?2:0,o=a===1?Gn:a===2&&(e.kernelSize===Gn&&(t.kernel===null||t.kernelSet!==Gn)||t.kernel!==null&&t.kernelSet===z.KernelSize)?z.KernelSize:null,s=a===1||a!==2&&null;t.kernel!==null&&t.kernelSet!==o&&(e.kernelSize===t.kernelSet&&(e.kernelSize=t.kernel),t.kernel=null),t.compensation!==null&&t.compensationSet!==s&&(e.compensation===t.compensationSet&&(e.compensation=t.compensation),t.compensation=null),o!==null&&t.kernel===null&&e.kernelSize!==o&&(t.kernel=e.kernelSize,t.kernelSet=o,e.kernelSize=o),s!==null&&t.compensation===null&&e.compensation!==s&&(t.compensation=e.compensation,t.compensationSet=s,e.compensation=s)}_disposeAndReclaim(){let e=this._hostCompound,t=!!this._host&&!this._partReleasedByHost;this.dispose(),t&&e&&!e.isDisposed()&&e.compactAtlas()}_getEffectiveWorldMatrix(e){return this._host?this._host.proxy.computeWorldMatrix(e):this.computeWorldMatrix(e)}_getActiveLodCameras(){return(this._scene.activeCameras?.length?this._scene.activeCameras:this._scene.activeCamera?[this._scene.activeCamera]:[]).filter(e=>!!e)}evaluateOptimalLods(e=null){let t=e?[e]:this._getActiveLodCameras();if(t.length===0||this._leafNodes.length===0)return;let n=Math.max(0,this._metadata.lodLevels-1),i=this._lodBaseDistance,a=this._lodMultiplier,o=this._lodBehindPenalty,s=this._lodRangeMin,c=this._lodRangeMax,l=this._splatBudgetEnabled(),u=this._scene.getEngine().getRenderHeight()||1,f=this._scene.getEngine();this._getEffectiveWorldMatrix(!1).invertToRef(rr);let p=t.map(e=>{let t=f.getAspectRatio(e)||1,n=Math.tan(e.fov*.5);e.fovMode===r.FOVMODE_HORIZONTAL_FIXED&&(n/=t);let i=n*t,a=Math.min(n,i)/Jn,s=u*(e.viewport?e.viewport.height:1),c=d.TransformCoordinatesToRef(e.globalPosition,rr,ir),l={px:c.x,py:c.y,pz:c.z,fwx:0,fwy:0,fwz:0,fovScale:a,tanHalfV:n,pixelHeight:s};if(o>1){e.getDirectionToRef(sr,or);let t=d.TransformNormalToRef(or,rr,ar);t.normalize(),l.fwx=t.x,l.fwy=t.y,l.fwz=t.z}return l});for(let e of this._leafNodes){let t=e.bound.min,r=e.bound.max,u=(t[0]+r[0])*.5,d=(t[1]+r[1])*.5,f=(t[2]+r[2])*.5,m=r[0]-t[0],h=r[1]-t[1],g=r[2]-t[2],_=.5*Math.sqrt(m*m+h*h+g*g),v=1/0,y=0;for(let e of p){let s=e.px<t[0]?t[0]:e.px>r[0]?r[0]:e.px,c=e.py<t[1]?t[1]:e.py>r[1]?r[1]:e.py,p=e.pz<t[2]?t[2]:e.pz>r[2]?r[2]:e.pz,m=s-e.px,h=c-e.py,g=p-e.pz,b=Math.sqrt(m*m+h*h+g*g),x=b;if(o>1&&b>.01){let t=(e.fwx*m+e.fwy*h+e.fwz*g)/b;t<0&&(x=b*(1+-t*(o-1)))}let S=x*e.fovScale,C;if(n===0||S<i)C=0;else for(C=n;C>1&&S<i*a**(C-1);)C--;if(C<v&&(v=C),l){let t=u-e.px,n=d-e.py,r=f-e.pz,i=Math.sqrt(t*t+n*n+r*r),a=_*e.pixelHeight/(Math.max(i,1e-4)*e.tanHalfV);a>y&&(y=a)}}v<s?v=s:v>c&&(v=c),this._frustumCulling&&e.inFrustum===!1&&(v=c),e.optimalLod=v,l&&(e.pixelSize=y)}}_displayedLodLevel(e){return this._debugLodSource===`optimal`?e.optimalLod??e.activeLod??0:e.activeLod??0}_refreshDebugDisplay(){this._debugLodSource===`optimal`&&this.evaluateOptimalLods(),this._buildDebugMesh();let e=this._debugDisplay;e&&!this._debugObserver?this._debugObserver=this._scene.onBeforeRenderObservable.add(()=>this._onDebugFrame()):!e&&this._debugObserver&&(this._scene.onBeforeRenderObservable.remove(this._debugObserver),this._debugObserver=null)}_onDebugFrame(){this._debugLodSource===`optimal`&&this.evaluateOptimalLods(),this._computeDebugSignature()!==this._debugSignature&&this._updateDebugColors()}_buildDebugMesh(){this._debugMesh&&=(this._debugMesh.dispose(),null),this._debugColorData=null;let e=[],t=[];for(let n of this._leafNodes){let r=ur[this._displayedLodLevel(n)%ur.length],i=n.bound.min,a=n.bound.max,o=[new d(i[0],i[1],i[2]),new d(a[0],i[1],i[2]),new d(a[0],a[1],i[2]),new d(i[0],a[1],i[2]),new d(i[0],i[1],a[2]),new d(a[0],i[1],a[2]),new d(a[0],a[1],a[2]),new d(i[0],a[1],a[2])];for(let n of cr)e.push([o[n[0]],o[n[1]]]),t.push([r,r])}if(this._debugSignature=this._computeDebugSignature(),e.length===0)return;let n=Gt(this.name+`_lodDebug`,{lines:e,colors:t,updatable:!0,useVertexAlpha:!1},this._scene);n.parent=this,n.isPickable=!1,n.doNotSerialize=!0,n.reservedDataStore={hidden:!0},this._debugMesh=n,this._debugColorData=new Float32Array(this._leafNodes.length*lr*4)}_updateDebugColors(){if(!this._debugMesh||!this._debugColorData)return;let e=this._debugColorData,t=0;for(let n of this._leafNodes){let r=ur[this._displayedLodLevel(n)%ur.length];for(let n=0;n<lr;n++)e[t++]=r.r,e[t++]=r.g,e[t++]=r.b,e[t++]=r.a}this._debugMesh.updateVerticesData(v.ColorKind,e),this._debugSignature=this._computeDebugSignature()}_computeDebugSignature(){let e=0;for(let t of this._leafNodes)e=e*31+this._displayedLodLevel(t)|0;return e}_clearDebugDisplay(){this._debugObserver&&=(this._scene.onBeforeRenderObservable.remove(this._debugObserver),null),this._debugMesh&&=(this._debugMesh.dispose(),null),this._debugColorData=null,this._debugSignature=0}_collectLodEntries(e){if(e.children){for(let t of e.children)this._collectLodEntries(t);return}if(!e.lods)return;let n=e.bound?.min,r=e.bound?.max;if(!n||!r||n.length<3||r.length<3||!n.every(e=>Number.isFinite(e))||!r.every(e=>Number.isFinite(e)))return;let i=r[0]-n[0],a=r[1]-n[1],o=r[2]-n[2],s=Math.sqrt(i*i+a*a+o*o);if(!Number.isFinite(s)||s<=0)return;let c=Math.floor(Number(this._metadata.lodLevels)),u=Number.isFinite(c)&&c>0?c-1:0,f=[];for(let t of Object.keys(e.lods)){let n=Number(t),r=e.lods[t],i=r?Math.floor(Number(r.count)):NaN;if(Number.isInteger(n)&&String(n)===t&&n>=0&&n<=u&&r&&Number.isFinite(i)&&i>0){if(this._streamOptions.rangeResidency&&(!Number.isSafeInteger(r.file)||r.file<0||r.file>=this._metadata.filenames.length)){l.Warn(`GaussianSplattingStream: invalid LOD file index ${r.file}; skipping level ${n}.`);continue}r.count=i,f.push(n)}}if(f.length===0)return;f.sort((e,t)=>e-t);let p=[],m=1/0;for(let t of f){let n=e.lods[String(t)].count;n<=m&&(p.push(t),m=n)}e.availableLevels=p,e.baseLod=p[p.length-1],e.activeLod=void 0,e.lodCooldown=0,e.inFrustum=!0,e.cullBounds=new t(d.FromArray(n),d.FromArray(r)),this._leafNodes.push(e)}async _streamAllAsync(){let t=this._collectAllFileIds(),n=this._collectBaseFileIds();this._baseFileIds.clear();for(let e of n)this._baseFileIds.add(e);if(this._leafNodes.length>0&&n.length===0)throw Error(`GaussianSplattingStream: no valid coarse source files were referenced.`);let r=t.length>er&&n.length<t.length;r&&this._decodeSh&&(this._streamShDegree=Qn,this._shTextureCount=$n);let i=r?n:t,a=await this._gatherCountsAsync(i);if(this._disposed)return;for(let e of n){let t=this._fileCounts.get(e);if(!this._fileMeta.has(e)||t===void 0||t<=0)throw Error(`GaussianSplattingStream: required coarse metadata for file ${e} is unavailable or invalid.`)}this._resolveMinimumResidentSplats(n,a),r||(this._resolveLod0SplatCount(),this._metadataReady=!0);let o=null;if(!r){o=1+a;for(let n of t){let t=this._fileCounts.get(n);t!==void 0&&t>0&&(o=e._SafeAddCounts(o,t,`stream capacity`))}}if(this._minimumResidentSplats<=1)throw Error(`GaussianSplattingStream: stream produced no splats.`);let s=0;for(let e of n)s=Math.max(s,this._fileCounts.get(e));let c=this._resolveResidentBudget(o,s);if(this._evictionEnabled=r||o!==null&&c<o,this._residency=new Mn(c,this._evictionCooldownFrames,e=>this._onFileEvicted(e)),this._residency.pin(Yn,1),a>0){let e=this._residency.allocate(Q,a);e===null?(l.Warn(`GaussianSplattingStream: environment does not fit the memory budget; skipping it.`),this._environmentFiles=null):this._environmentRange={offset:e,count:a}}if(this._hostCompound){let e=p.Compose(new d(1,-1,1),h.RotationYawPitchRoll(0,-Math.PI/2,0),d.ZeroReadOnly),t=this._reserveHostedPart(c,e);this._host=t,this._registerHostedPart(),this._positionBase=t.base,this._hostCompound.registerLodBudgetParticipant(this);let n=this._hostCompound,r=n.onPartRemovedObservable.add(e=>{!this._disposed&&this._host&&e===this._host.partIndex&&(this._partReleasedByHost=!0,this.dispose())});this._hostUnsubRemove=()=>n.onPartRemovedObservable.remove(r);let i=this._shTextureCount>0&&t.shMrtAtlas?{textureCount:this._shTextureCount,externalMrts:t.shMrtAtlas}:void 0,a=this._needsRotationScale&&t.rotMrtAtlas?{externalMrt:t.rotMrtAtlas}:void 0;this._workBuffer=new On(this._scene,t.capacity,{mrt:t.mrtAtlas,width:t.atlasWidth,baseOffset:t.base},i,a),this._readbackCandidate=this._workBuffer.supportsAsyncCentersReadback,this._splatPositions=t.splatPositions,this._vertexCount=c;let o=this._workBuffer;this._unsubBeforeRebuild=t.onBeforeAtlasRebuild(()=>{o.backupRegion(),this._positionSnapshot=this._splatPositions?this._splatPositions.slice(this._positionBase*4,(this._positionBase+this._vertexCount)*4):null}),this._unsubAfterRebuild=t.onAfterAtlasRebuild(()=>{t.mrtAtlas&&o.rebindAtlas(t.mrtAtlas),o.rebindShAtlas(t.shMrtAtlas),o.rebindRotAtlas(t.rotMrtAtlas),this._positionBase=t.base,o.setBaseOffset(t.base),o.restoreRegion(),this._splatPositions=t.splatPositions,this._positionSnapshot&&this._splatPositions&&(this._splatPositions.set(this._positionSnapshot,this._positionBase*4),this._positionSnapshot=null)}),t.setActiveRanges([])}else{let e=this._shTextureCount>0?{textureCount:this._shTextureCount}:void 0,t=this._needsRotationScale?{}:void 0;this._workBuffer=new On(this._scene,c,void 0,e,t),this._readbackCandidate=this._workBuffer.supportsAsyncCentersReadback;let n=new Float32Array(c*4),r=this._workBuffer.textures,i=e?this._workBuffer.shTextures:void 0,a=t?this._workBuffer.rotationTextures:void 0;this._setExternalWorkBuffer(r[0],r[1],r[2],r[3],n,c,i,this._streamShDegree,a),this.setSplatIndexRanges([]),this.setEnabled(!0)}if(!(this._host&&this._workBuffer&&(await this._waitForCanBackupAsync(this._workBuffer),this._disposed))){this._environmentRange&&this._environmentFiles&&await this._decodeEnvironmentAsync(),this._environmentFiles=null;for(let e of n){if(this._disposed)return;if(!await this._decodeFileAsync(e))throw Error(`GaussianSplattingStream: required coarse file ${e} failed to decode.`)}if(!this._disposed){for(let e of this._leafNodes)if(e.activeLod!==e.baseLod||e.activeFile===void 0)throw Error(`GaussianSplattingStream: the complete coarse layer could not be activated.`);if(this._baseLayerReady=!0,this._resolvePartReady(),r){let e=t.filter(e=>!this._baseFileIds.has(e));if(await this._gatherCountsAsync(e,!1),this._resolveLod0SplatCount(),this._metadataReady=!0,this._disposed)return}this._lodObserver||=this._scene.onBeforeRenderObservable.add(()=>this._onLodFrame())}}}async _waitForCanBackupAsync(e){for(let t=0;t<600&&!this._disposed;t++){if(e.canBackup)return;await new Promise(e=>this._scene.onBeforeRenderObservable.addOnce(()=>e()))}!this._disposed&&!e.canBackup&&l.Warn(`GaussianSplattingStream: backup/restore copy shaders did not compile in time; a grow/compaction before they are ready may drop streamed data.`)}_resolveResidentBudget(t=null,n=0){let r=this._maxResidentSplats>0||this._memoryBudgetMb>0,i=this._maxResidentSplats>0?this._maxResidentSplats:1/0,a=this._bytesPerResidentSplat();if(this._memoryBudgetMb>0){let e=Math.floor(this._memoryBudgetMb*1024*1024/a);i=Math.min(i,e)}if(!r&&t!==null)i=t;else if(r)i<this._minimumResidentSplats&&l.Warn(`GaussianSplattingStream: the requested initial residency (${i} splats) is below the complete coarse minimum (${this._minimumResidentSplats}); using the minimum.`);else{let t=this._scene.getEngine().hostInformation?.isMobile?nr:tr,r=Math.floor(t*1024*1024/a),o=Math.max(0,Math.floor(n)),s=e._SafeAddCounts(this._minimumResidentSplats,o,`automatic resident capacity`);i=Math.max(r,s)}if(i=Math.max(this._minimumResidentSplats,Math.floor(i)),t!==null&&(i=Math.min(i,t)),t!==null||this._minimumResidentSplats>0){let e=Math.floor(this._scene.getEngine().getCaps().maxTextureSize),t=e*e;if(!Number.isSafeInteger(t)||this._minimumResidentSplats>t||(i>t&&(i=t),i<this._minimumResidentSplats))throw Error(`GaussianSplattingStream: minimum resident splat count ${this._minimumResidentSplats} exceeds the device texture capacity ${t}.`)}if(!Number.isSafeInteger(i)||i<this._minimumResidentSplats||i<1)throw Error(`GaussianSplattingStream: resolved resident capacity is invalid.`);return this._residentBudget=i,i}_bytesPerResidentSplat(){let e=this._scene.getEngine().getCaps(),t=Dn(e,0,!1);return Xn+(Math.max(Zn,t)+(Dn(e,this._shTextureCount,this._needsRotationScale)-t))}_collectAllFileIds(){let e=new Set;for(let t of this._leafNodes)for(let n of t.availableLevels){let r=t.lods[String(n)];r&&e.add(r.file)}return Array.from(e).sort((e,t)=>e-t)}_collectBaseFileIds(){let e=new Set;for(let t of this._leafNodes){let n=t.lods?.[String(t.baseLod)];n&&e.add(n.file)}return Array.from(e).sort((e,t)=>e-t)}_resolveMinimumResidentSplats(t,n){let r=e._SafeAddCounts(1,Math.max(0,Math.floor(n)),`minimum resident splats`);for(let n of t){let t=this._fileCounts.get(n);if(t===void 0||!Number.isSafeInteger(t)||t<=0)throw Error(`GaussianSplattingStream: required coarse metadata for file ${n} is unavailable or invalid.`);r=e._SafeAddCounts(r,t,`minimum resident splats`)}this._minimumResidentSplats=r}_resolveLod0SplatCount(){let e=0,t=!1;for(let n of this._leafNodes){if(n.availableLevels?.[0]!==0)continue;let r=n.lods?.[`0`];if(!r||(t=!0,!this._fileCounts.has(r.file)||!this._fileMeta.has(r.file))||(e+=r.count,!Number.isSafeInteger(e))){this._lod0SplatCount=Object.freeze({status:`unavailable`});return}}this._lod0SplatCount=Object.freeze(t?{status:`available`,count:e}:{status:`unavailable`})}async _gatherCountsAsync(t,n=!0){let r=0,i=0,a=0,o=t=>{let n=e._GetShInfo(t);n.degree>i&&(i=n.degree),n.coeffs>a&&(a=n.coeffs)};if(n&&this._metadata.environment)try{let t=this._rootUrl+this._metadata.environment,n=await this._downloadManager.loadFileAsync(t),i=await this._unzipAsync(new Uint8Array(n)),a=i.get(`meta.json`);if(a){let t=JSON.parse(new TextDecoder().decode(a));K(t,G(t)),r=e._GetSplatCount(t),o(t),this._environmentFiles=i}}catch(e){l.Warn(`GaussianSplattingStream: failed to load environment: `+(e?.message??e))}await Promise.all(t.map(async t=>{let n=this._metadata.filenames[t];if(!n)l.Warn(`GaussianSplattingStream: missing filename for file index ${t}.`);else try{let r=this._rootUrl+n,i=r.substring(0,r.lastIndexOf(`/`)+1),a=await this._downloadManager.loadFileAsync(r),o=JSON.parse(new TextDecoder().decode(new Uint8Array(a)));K(o,G(o)),this._fileCounts.set(t,e._GetSplatCount(o)),this._fileMeta.set(t,{sogData:o,subRootUrl:i})}catch(e){l.Warn(`GaussianSplattingStream: failed to load metadata for ${n}: ${e?.message??e}`)}}));for(let{sogData:e}of this._fileMeta.values())o(e);return this._decodeSh&&i>0&&a>0&&(this._streamShDegree=Math.max(this._streamShDegree,i),this._shTextureCount=Math.max(this._shTextureCount,Math.ceil(a*3/16))),this._streamOptions.rangeResidency&&this._initializeResidencyPages(t),r}_initializeResidencyPages(e){let t=new Set(e),n=[];for(let e of this._leafNodes)for(let r of e.availableLevels){let i=e.lods[String(r)];t.has(i.file)&&n.push(i)}let{pages:r,invalidFiles:i}=Wn(n,this._fileCounts,this._baseFileIds,this._metadata.filenames.length,this._nextPageId);for(let e of i)l.Warn(`GaussianSplattingStream: invalid LOD interval in file ${e}; keeping it as one resident file.`);for(let e of r){let t=this._fileMeta.get(e.source.file);this._fileMeta.set(e.id,t),this._fileCounts.set(e.id,e.source.count);let n=Object.freeze({...e.source});this._residencyPages.set(e.id,n);let r=this._resolveSplitPack(e.id,n,t.sogData);r&&this._splitPacks.set(e.id,r);for(let t of e.entries)t.file=e.id,t.offset-=e.source.offset}this._nextPageId+=r.length,r.length&&(this._forceLodUpdate=!0)}_resolveSplitPack(t,n,r){let i=this._streamOptions.rangePack;if(!i)return null;try{let a=i(n,r);if(!a)return null;try{K(a.sogData,G(a.sogData))}catch(e){return l.Warn(`GaussianSplattingStream: split pack for page ${t} is unusable (${e?.message??e}); using the source pack.`),null}return e._GetSplatCount(a.sogData)===n.count?a:(l.Warn(`GaussianSplattingStream: split pack for page ${t} does not hold ${n.count} splats; using the source pack.`),null)}catch(e){return l.Warn(`GaussianSplattingStream: rangePack failed for page ${t}: ${e?.message??e}; using the source pack.`),null}}async _loadPrefetchedPackAsync(t,n){let r=t.sogData,i=new Set([...r.means?.files??[],...r.scales?.files??[],...r.quats?.files??[],...r.sh0?.files??[],...r.shN?.files??[]]),a=new Map;if(await Promise.all(Array.from(i,async e=>{a.set(e,new Uint8Array(await this._downloadManager.loadFileAsync(t.subRootUrl+e,n)))})),this._disposed)return null;a.set(`meta.json`,new TextEncoder().encode(JSON.stringify(r)));let o=(await J(a,``,this._scene,!this._useGpuPositionReadback)).sogTextures;return o?this._disposed?(e._DisposePack(o),null):o:null}async _getRangeSourcePackAsync(t,n){if(this._rangeSourcePack?.file===t)return this._rangeSourcePackReuses++,this._rangeSourcePack.pack;this._disposeRangeSourcePack();let r=await this._loadPrefetchedPackAsync(n,t);return r?this._disposed?(e._DisposePack(r),null):(this._rangeSourcePackLoads++,this._rangeSourcePack={file:t,pack:r},r):null}_disposeRangeSourcePack(){this._rangeSourcePack&&=(e._DisposePack(this._rangeSourcePack.pack),null)}static _CloneLodMetadata(t){return{...t,tree:e._CloneLodNode(t.tree)}}static _CloneLodNode(t){let n={};if(t.bound&&(n.bound={min:Array.isArray(t.bound.min)?t.bound.min.slice():t.bound.min,max:Array.isArray(t.bound.max)?t.bound.max.slice():t.bound.max}),Array.isArray(t.children)&&(n.children=t.children.map(t=>e._CloneLodNode(t))),t.lods){n.lods={};for(let e of Object.keys(t.lods)){let r=t.lods[e];n.lods[e]=r&&typeof r==`object`?{...r}:r}}return n}_enqueueDecode(e){this._decodedFiles.has(e)||this._loadingFiles.has(e)||!this._fileMeta.has(e)||this._decodeQueue.indexOf(e)===-1&&this._decodeQueue.push(e)}_pumpDecodeQueue(){let e=0;for(;this._decodeQueue.length>0&&e<this._maxDecodesPerFrame;){let t=this._decodeQueue.shift();this._decodedFiles.has(t)||this._loadingFiles.has(t)||(e++,this._decodeFileAsync(t).catch(e=>{l.Warn(`GaussianSplattingStream: decode failed: `+(e?.message??e))}))}}_applyPositions(e,t,n){this._splatPositions.set(e,(this._positionBase+t)*4),this._updateBounds(e,n),this._sinkPostPositionsRange(t,n)}_sinkSetActiveRanges(e){this._host?this._host.setActiveRanges(e):this.setSplatIndexRanges(e)}_sinkPostPositionsRange(e,t){this._host?this._host.postPositionsRange(e,t):this._postWorkerPositionsRange(e,t)}_sinkNotifyDataChanged(){this._host?this._host.notifyDataChanged():this._notifyWorkerNewData()}get _sinkIsDepthSortSettled(){return this._host?this._host.isDepthSortSettled:this._isDepthSortSettled}async _probeReadbackAsync(e,t,n){if(this._readbackProbed=!0,!this._workBuffer)return;let r=Math.min(t,1024),i=!1;try{let t=await this._workBuffer.readCentersRangeAsync(e,r);if(this._disposed)return;if(t&&t.length>=r*4){i=!0;for(let e=0;e<r&&i;e++)for(let r=0;r<3;r++){let a=t[e*4+r],o=n[e*4+r];if(Math.abs(a-o)>.01*(1+Math.abs(o))){i=!1;break}}}}catch{i=!1}this._useGpuPositionReadback=i,l.Log(i?`GaussianSplattingStream: GPU position readback validated; streamed LOD positions are read back from the GPU.`:`GaussianSplattingStream: GPU position readback unavailable; decoding LOD positions on the CPU.`)}async _applyDecodedPositionsAsync(e,t,n,r=0){if(this._useGpuPositionReadback&&this._workBuffer){let e=await this._workBuffer.readCentersRangeAsync(t,n);if(this._disposed)return!1;if(e&&this._splatPositions)return this._applyPositions(e,t,n),!0}let i=e.positions.length>=(r+n)*4?e.positions.subarray(r*4,(r+n)*4):null;return!i||!this._splatPositions?!1:(this._applyPositions(i,t,n),!this._readbackProbed&&this._readbackCandidate&&await this._probeReadbackAsync(t,n,i),!0)}async _decodeEnvironmentAsync(){if(!this._environmentRange||!this._environmentFiles||!this._workBuffer)return;let t=this._environmentRange,n=!1;try{let r=await J(this._environmentFiles,``,this._scene,!this._useGpuPositionReadback,this._downloadManager),i=r.sogTextures;if(!i){l.Warn(`GaussianSplattingStream: environment decoding produced no texture data.`);return}try{if(this._disposed||!this._workBuffer||(await this._workBuffer.decodeAsync(i,t.offset),this._disposed))return;let e=await this._applyDecodedPositionsAsync(i,t.offset,t.count);if(this._disposed)return;if(!e){l.Warn(`GaussianSplattingStream: decoded positions could not be applied for the environment.`);return}if(this._residency?.pin(Q,t.count)!==t.offset)throw Error(`GaussianSplattingStream: decoded environment could not be pinned.`);n=!0,r.trainedWithAntialiasing&&this._markAntialiased(Q),this._refreshActiveRanges()}finally{e._DisposePack(i)}}catch(e){l.Warn(`GaussianSplattingStream: failed to decode environment: `+(e?.message??e))}finally{n||(this._residency?.free(Q),this._environmentRange=null)}}async _decodeFileAsync(t){if(this._decodedFiles.has(t))return!0;if(this._loadingFiles.has(t)||!this._residency)return!1;let n=this._fileMeta.get(t),r=this._fileCounts.get(t);if(!n||r===void 0)return!1;this._loadingFiles.add(t),this._cancelledDecodes.delete(t);let i=!1,a=this._residencyPages.get(t),o=this._splitPacks.get(t),s=null;try{let c,u=!0;if(o)c=await this._loadPrefetchedPackAsync(o,t);else if(a){if(s=await this._acquireDecodeGateAsync(),this._disposed||this._cancelledDecodes.has(t))return!1;c=await this._getRangeSourcePackAsync(a.file,n),u=!1,c&&(this._activeRangeSource=a.file)}else c=(await J(n.sogData,n.subRootUrl,this._scene,!this._useGpuPositionReadback,this._downloadManager,t)).sogTextures??null;if(!c)return!1;o&&this._rangeSplitPackLoads++;let d=a&&!o?a.offset:0;s??=await this._acquireDecodeGateAsync();try{if(this._disposed||!this._workBuffer||this._cancelledDecodes.has(t))return!1;let e=this._residency;if(!e)return!1;let s=e.allocate(t,r);if(s===null&&(s=await this._relayoutAndAllocateAsync(t,r)),s===null)return this._cancelledDecodes.has(t)||l.Warn(`GaussianSplattingStream: resident memory budget full; skipping LOD file ${t}.`),!1;if(i=!0,this._disposed||!this._workBuffer||this._cancelledDecodes.has(t)||(a?await this._workBuffer.decodeAsync(c,s,d,r):await this._workBuffer.decodeAsync(c,s),this._disposed||this._cancelledDecodes.has(t)))return!1;let u=await this._applyDecodedPositionsAsync(c,s,r,d);if(this._disposed||this._cancelledDecodes.has(t))return!1;if(!u)return l.Warn(`GaussianSplattingStream: decoded positions could not be applied for LOD file ${t}.`),!1;if(this._baseFileIds.has(t)&&e.pin(t,r)!==s)throw Error(`GaussianSplattingStream: required coarse file ${t} could not be pinned.`);return this._decodedFiles.add(t),(o?.sogData??n.sogData).model===`antialiased`&&this._markAntialiased(t),this._applyDesiredLods()&&this._refreshActiveRanges(),!0}finally{u&&e._DisposePack(c)}}catch(e){if(!this._cancelledDecodes.has(t))throw e;return!1}finally{a&&!o&&s&&(this._activeRangeSource=null),s?.(),i&&!this._decodedFiles.has(t)&&this._residency?.free(t);let e=this._cancelledDecodes.has(t);this._loadingFiles.delete(t),this._cancelledDecodes.delete(t),e&&!this._disposed&&(this._fileRefs.get(t)??0)>0&&this._enqueueDecode(t)}}async _acquireDecodeGateAsync(){let e=this._decodeGate,t;return this._decodeGate=new Promise(e=>{t=e}),await e,t}async _relayoutAndAllocateAsync(e,t){return!this._residency||!this._workBuffer||this._residency.freeSize<t?null:await new Promise(n=>{let r=()=>{this._disposed||!this._residency||!this._workBuffer||this._cancelledDecodes.has(e)?n(null):this._workBuffer.isRelayoutReady()?(this._performRelayout(),n(this._residency.allocate(e,t))):this._scene.onBeforeRenderObservable.addOnce(r)};this._scene.onBeforeRenderObservable.addOnce(r)})}_performRelayout(){if(!this._residency||!this._workBuffer||!this._splatPositions)return;let e=this._relayoutOldOffsets;e.clear();for(let t of this._residency.getResidentBlocks())e.set(t.file,t.offset);if(this._residency.compact().length===0)return;let t=this._residency.capacity;this._relayoutSrcIndex&&this._relayoutSrcIndex.length===t||(this._relayoutSrcIndex=new Float32Array(t));let n=this._relayoutSrcIndex;n.fill(-1);let r=this._residency.getResidentBlocks();for(let t of r){let r=e.get(t.file);for(let e=0;e<t.count;e++)n[t.offset+e]=r+e}this._workBuffer.relayoutSync(n);let i=this._splatPositions,a=this._positionBase;r.sort((e,t)=>e.offset-t.offset);for(let t of r){let n=e.get(t.file);n!==t.offset&&i.copyWithin((a+t.offset)*4,(a+n)*4,(a+n+t.count)*4)}if(this._environmentRange){let e=this._residency.offset(Q);e!==void 0&&(this._environmentRange.offset=e)}this._sinkNotifyDataChanged(),this._refreshActiveRanges()}_onFileEvicted(e){this._decodedFiles.delete(e),this._unmarkAntialiased(e)}_cappedLevelForNode(e,t){let n=e.availableLevels,r=this._maxDetailLod,i=-1,a=1/0;for(let e of n){if(e<r)continue;let n=Math.abs(e-t);n<a&&(i=e,a=n)}return i<0?e.baseLod:i}_computeTargetLevels(){let e=this._effectiveSplatBudget();if(e<=0){for(let e of this._leafNodes){let t=e.optimalLod??e.baseLod;e.targetLevel=this._cappedLevelForNode(e,t)}return}let t=Math.max(0,e-this._environmentSplatCount());this._convergePixelThreshold(t);let n=this._lodPixelThreshold;for(let e of this._leafNodes)e.targetLevel=this._budgetedLevel(e,n)}_environmentSplatCount(){let e=this._environmentRange?Math.floor(Number(this._environmentRange.count)):0;return Number.isFinite(e)&&e>0?e:0}_budgetedLevel(e,t){let n=e.optimalLod??e.baseLod,r=e.pixelSize??0,i=0;return r>0&&t>r&&(i=Math.max(0,Math.round(Math.log(t/r)/Math.log(this._lodMultiplier)))),this._cappedLevelForNode(e,n+i)}_countAtLevel(e,t){let n=e.lods[String(t)];return n?n.count:0}_totalSplatsAtThreshold(e){let t=0;for(let n of this._leafNodes)t+=this._countAtLevel(n,this._budgetedLevel(n,e));return t}_convergePixelThreshold(e){if(this._totalSplatsAtThreshold(1)<=e){this._lodPixelThreshold=1;return}let t=1;for(let e of this._leafNodes)e.pixelSize&&e.pixelSize>t&&(t=e.pixelSize);let n=Math.min(32,Math.max(1,this._metadata.lodLevels)),r=t*this._lodMultiplier**+(n+1);if(this._totalSplatsAtThreshold(r)>e){this._lodPixelThreshold=r;return}let i=1,a=r;for(let t=0;t<40&&a-i>.001*a;t++){let t=.5*(i+a);this._totalSplatsAtThreshold(t)<=e?a=t:i=t}this._lodPixelThreshold=a}_residentLevelAtLeast(e,t){for(let n of e.availableLevels)if(n>=t&&this._decodedFiles.has(e.lods[String(n)].file))return n;return null}_applyDesiredLods(){let e=!1;for(let t of this._leafNodes){let n=t.targetLevel??t.baseLod;if(this._splatBudgetEnabled()&&t.activeLod!==void 0&&t.activeLod<n){let r=this._residentLevelAtLeast(t,n);r!==null&&r!==t.activeLod&&(this._switchActiveFile(t,t.lods[String(r)].file),t.activeLod=r,t.lodCooldown=this._lodCooldownFrames,e=!0)}if(t.lodCooldown&&t.lodCooldown>0)continue;let r;if(n!==t.activeLod){let i=t.lods[String(n)];i&&(this._decodedFiles.has(i.file)?(this._switchActiveFile(t,i.file),t.activeLod=n,t.lodCooldown=this._lodCooldownFrames,e=!0):r=i.file)}t.pendingFile!==r&&(t.pendingFile!==void 0&&this._releaseFileRef(t.pendingFile),r!==void 0&&this._acquirePendingFile(r),t.pendingFile=r)}return e}_switchActiveFile(e,t){e.activeFile!==t&&(e.activeFile!==void 0&&this._releaseFileRef(e.activeFile),this._acquireFileRef(t),e.activeFile=t)}_acquireFileRef(e){let t=(this._fileRefs.get(e)??0)+1;this._fileRefs.set(e,t),t===1&&this._residency?.cancelEviction(e)}_acquirePendingFile(e){this._acquireFileRef(e),this._enqueueDecode(e)}_releaseFileRef(e){let t=(this._fileRefs.get(e)??0)-1;if(t>0){this._fileRefs.set(e,t);return}if(this._fileRefs.delete(e),this._decodedFiles.has(e)){this._evictionEnabled&&this._residency?.scheduleEviction(e);return}let n=this._decodeQueue.indexOf(e);if(n!==-1&&this._decodeQueue.splice(n,1),this._loadingFiles.has(e)){let t=this._residencyPages.get(e);if(t){let n=!1;for(let e of this._decodeQueue)if(!this._splitPacks.has(e)&&this._residencyPages.get(e)?.file===t.file){n=!0;break}this.cancelRangeLoads([e],n?[t.file]:[])}else this._cancelledDecodes.add(e),this._downloadManager.cancelGroup(e)}else if(n!==-1){let t=this._residencyPages.get(e);if(t&&!this._splitPacks.has(e)){let e=!1,n=!1;for(let r of this._loadingFiles)if(!(this._splitPacks.has(r)||this._residencyPages.get(r)?.file!==t.file)){if(this._cancelledDecodes.has(r))n=!0;else{e=!0;break}}if(n&&!e){for(let n of this._decodeQueue)if(!this._splitPacks.has(n)&&this._residencyPages.get(n)?.file===t.file){e=!0;break}e||this._downloadManager.cancelGroup(t.file)}}}}_onLodFrame(){if(this._disposed||!this._baseLayerReady)return;if(this._hostCompound&&this._scanVisibleStaticParts()!==this._staticPartState&&this._updateAntialiasing(),this._rangeSourcePack){let e=this._rangeSourcePack.file,t=this._activeRangeSource===e;if(!t){for(let n of this._loadingFiles)if(!this._cancelledDecodes.has(n)&&!this._splitPacks.has(n)&&this._residencyPages.get(n)?.file===e){t=!0;break}}if(!t){for(let n of this._decodeQueue)if(!this._splitPacks.has(n)&&this._residencyPages.get(n)?.file===e){t=!0;break}}t||this._disposeRangeSourcePack()}let e=!1;for(let t of this._leafNodes)t.lodCooldown&&t.lodCooldown>0&&(t.lodCooldown--,t.lodCooldown===0&&t.targetLevel!==void 0&&t.targetLevel!==t.activeLod&&(e=!0));this._evictionEnabled&&this._residency?.tick(),this._pumpDecodeQueue();let t=this._updateNodeFrustum(),n=this._forceLodUpdate||t||e;if(!n&&++this._framesSinceLodUpdate>=this._lodUpdateInterval){let e=this._getActiveLodCameras(),t=this._lodUpdateDistance;if(e.length!==this._lastLodCamPositions.length||this._computeLodSignature(e)!==this._lastLodSignature)n=!0;else for(let r=0;r<e.length;r++)if(d.DistanceSquared(e[r].globalPosition,this._lastLodCamPositions[r])>=t*t){n=!0;break}}if(n){this._forceLodUpdate=!1,this._framesSinceLodUpdate=0;let e=this._getActiveLodCameras();this._lastLodCamPositions.length=0;for(let t of e)this._lastLodCamPositions.push(t.globalPosition.clone());this._lastLodSignature=this._computeLodSignature(e),this.evaluateOptimalLods(),this._computeTargetLevels(),this._applyDesiredLods()&&this._refreshActiveRanges()}}_computeLodSignature(e){let t=this._scene.getEngine(),n=`${t.getRenderWidth()}x${t.getRenderHeight()}#${this._getEffectiveWorldMatrix(!1).updateFlag}`;for(let t of e){let e=t.viewport;n+=`|${t.uniqueId}:${t.fov}:${t.fovMode}:${e.x},${e.y},${e.width},${e.height}`}return n}_updateNodeFrustum(){let e=this._getActiveLodCameras(),t=!1;if(!this._frustumCulling||e.length===0){for(let e of this._leafNodes)e.inFrustum===!1&&(e.inFrustum=!0,t=!0);return t}let n=this._leafNodes,r=this._frustumScratch,i=this._getEffectiveWorldMatrix(!1);for(let e=0;e<n.length;e++)r[e]=!1;for(let t of e){t.getViewMatrix().multiplyToRef(t.getProjectionMatrix(),this._cullCameraViewProj),i.multiplyToRef(this._cullCameraViewProj,this._cullViewProj),A.GetPlanesToRef(this._cullViewProj,this._frustumPlanes);let e=!0;for(let t of this._frustumPlanes)if(!Number.isFinite(t.normal.x)||!Number.isFinite(t.normal.y)||!Number.isFinite(t.normal.z)||!Number.isFinite(t.d)||t.normal.lengthSquared()===0){e=!1;break}if(e)for(let e=0;e<n.length;e++)!r[e]&&n[e].cullBounds.isInFrustum(this._frustumPlanes)&&(r[e]=!0);else for(let e=0;e<n.length;e++)r[e]=!0}for(let e=0;e<n.length;e++)r[e]!==n[e].inFrustum&&(n[e].inFrustum=r[e],t=!0);return t}static _NormalizeResidentLimit(e,t,n){if(!Number.isFinite(e))throw RangeError(`GaussianSplattingStream: ${t} must be finite.`);if(e<=0)return 0;let r=n?Math.max(1,Math.floor(e)):e;if(r>2**53-1)throw RangeError(`GaussianSplattingStream: ${t} is outside the supported range.`);return r}static _SafeAddCounts(e,t,n){let r=e+t;if(!Number.isSafeInteger(e)||e<0||!Number.isSafeInteger(t)||t<0||!Number.isSafeInteger(r))throw Error(`GaussianSplattingStream: ${n} exceeds the supported integer range.`);return r}static _GetSplatCount(e){let t=e.count??(Array.isArray(e.means.shape)?e.means.shape[0]:0),n=Math.floor(Number(t));return Number.isFinite(n)&&n>0?n:0}static _GetShInfo(e){if(!e.shN)return{degree:0,coeffs:0};let t=0,n=e.shN.bands;if(typeof n==`number`&&Number.isFinite(n)&&n>0)t=Math.floor(n);else if(Array.isArray(e.shN.shape)&&Number.isFinite(e.shN.shape[1])&&e.shN.shape[1]>0){let n=Math.floor(e.shN.shape[1]/3);t=n>0?Math.round(Math.sqrt(n+1)-1):0}return t>0?(t>Qn&&(l.Warn(`GaussianSplattingStream: SH degree ${t} exceeds the maximum supported (${Qn}); clamping.`),t=Qn),{degree:t,coeffs:(t+1)**2-1}):{degree:0,coeffs:0}}static _DisposePack(e){e.meansTextureL.dispose(),e.meansTextureU.dispose(),e.scalesTexture.dispose(),e.quatsTexture.dispose(),e.sh0Texture.dispose(),e.shCentroidsTexture?.dispose(),e.shLabelsTexture?.dispose(),e.codebookTexture?.dispose()}_updateBounds(e,n){let r=this._boundsMin,i=this._boundsMax;for(let t=0;t<n;t++){let n=e[t*4+0],a=e[t*4+1],o=e[t*4+2];r.minimizeInPlaceFromFloats(n,a,o),i.maximizeInPlaceFromFloats(n,a,o)}this._host?this._host.expandBounds(r,i):this.setBoundingInfo(new t(r,i))}_refreshActiveRanges(){let t=[],n=new Set;this._environmentRange&&(t.push({offset:this._environmentRange.offset,count:this._environmentRange.count}),n.add(Q));for(let e of this._leafNodes){if(e.activeLod===void 0)continue;let r=e.lods[String(e.activeLod)];if(!r)continue;let i=this._residency?.offset(r.file);i!==void 0&&(t.push({offset:i+r.offset,count:r.count}),n.add(r.file))}this._sinkSetActiveRanges(e._CoalesceRanges(t)),this._activeFileIds=n,this._updateAntialiasing()}static _CoalesceRanges(e){if(e.length<=1)return e;let t=e.slice().sort((e,t)=>e.offset-t.offset),n=[{offset:t[0].offset,count:t[0].count}];for(let e=1;e<t.length;e++){let r=n[n.length-1],i=t[e],a=r.offset+r.count;i.offset<=a?r.count=Math.max(a,i.offset+i.count)-r.offset:n.push({offset:i.offset,count:i.count})}return n}async _unzipAsync(e){let t=this._streamOptions.fflate;t||=(window.fflate===void 0&&await N.LoadScriptAsync(this._streamOptions.deflateURL??`https://unpkg.com/fflate/umd/index.js`),window.fflate);let n=t.unzipSync(e),r=new Map;for(let[e,t]of Object.entries(n))r.set(e,t);return r}},fr=S({RegisterSPLATFileLoader:()=>hr,SPLATFileLoader:()=>$});function pr(e){if(e&&`kernelSize`in e&&`compensation`in e){let t=e;t.kernelSize=.1,t.compensation=!0}}var $=class t{constructor(e={}){this.name=D.name,this._assetContainer=null,this.extensions=D.extensions,this._loadingOptions={...t._DefaultLoadingOptions,...e}}createPlugin(e){return new t(e[D.name])}async importMeshAsync(e,t,n,r,i,a){let o=this._tryCreateLODStream(t,n,r);return o?{meshes:[o],particleSystems:[],skeletons:[],animationGroups:[],transformNodes:[],geometries:[],lights:[],spriteManagers:[]}:await this._parseAsync(e,t,n,r).then(e=>({meshes:e,particleSystems:[],skeletons:[],animationGroups:[],transformNodes:[],geometries:[],lights:[],spriteManagers:[]}))}_tryCreateLODStream(e,t,n){if(typeof t!=`string`)return null;let r;try{r=JSON.parse(t)}catch{return null}return dr.IsLODMetadata(r)?e._executeWithBlockedEntityCollection(!!this._assetContainer,()=>{let t=new dr(`GaussianSplattingStream`,r,n,e,{deflateURL:this._loadingOptions.deflateURL,fflate:this._loadingOptions.fflate});return t._parentContainer=this._assetContainer,t}):null}static _BuildPointCloud(t,n,r){return n.byteLength?t._executeWithBlockedEntityCollection(!!r,()=>{let i=new Uint8Array(n),o=new Float32Array(n),s=i.length/32,c=new Float32Array(s*3),l=new Float32Array(s*4);for(let e=0;e<s;e++)c[e*3+0]=o[8*e+0],c[e*3+1]=o[8*e+1],c[e*3+2]=o[8*e+2],l[e*4+0]=i[32*e+24+0]/255,l[e*4+1]=i[32*e+24+1]/255,l[e*4+2]=i[32*e+24+2]/255,l[e*4+3]=1;let u=new a(`PointCloud`,t);u._parentContainer=r;let d=new w;d.positions=c,d.colors=l,d.applyToMesh(u),u.geometry._parentContainer=r,r?.geometries.push(u.geometry);let f=new e(`point cloud material`,t);return f.emissiveColor=O.White(),f.disableLighting=!0,f.pointsCloud=!0,f.pointSize=1,f._parentContainer=r,r?.materials.push(f),u.material=f,u}):null}static _BuildMesh(e,t){let n=new a(`PLYMesh`,e),r=new Uint8Array(t.data),i=new Float32Array(t.data),o=r.length/32,s=[],c=new w;for(let e=0;e<o;e++){let t=i[8*e+0],n=i[8*e+1],r=i[8*e+2];s.push(t,n,r)}if(t.hasVertexColors){let e=new Float32Array(o*4);for(let t=0;t<o;t++){let n=r[32*t+24+0]/255,i=r[32*t+24+1]/255,a=r[32*t+24+2]/255;e[t*4+0]=n,e[t*4+1]=i,e[t*4+2]=a,e[t*4+3]=1}c.colors=e}return c.positions=s,c.indices=t.faces,c.applyToMesh(n),n}async _unzipWithFFlateAsync(e){let t=this._loadingOptions.fflate;t||=(window.fflate===void 0&&await N.LoadScriptAsync(this._loadingOptions.deflateURL??`https://unpkg.com/fflate/umd/index.js`),window.fflate);let{unzipSync:n}=t,r=n(e),i=new Map;for(let[e,t]of Object.entries(r))i.set(e,t);return i}_parseAsync(e,n,r,i){let a=[],o=e=>{n._executeWithBlockedEntityCollection(!!this._assetContainer,()=>{let r=this._loadingOptions.gaussianSplattingMesh??new R(`GaussianSplatting`,null,n,this._loadingOptions.keepInRam,this._loadingOptions.needsRotationScaleTextures);r._parentContainer=this._assetContainer,a.push(r),e.trainedWithAntialiasing&&pr(r.material),e.sogTextures?r.setSogTextureData(e.sogTextures):r.updateData(e.data,e.sh,{flipY:!1,opacityScale:e.opacityScale},void 0,e.shDegree),r.opacityScale=e.opacityScale??1,r.scaling.y*=-1,r.computeWorldMatrix(!0),r.safeOrbitCameraLimits=t._ExtractSafeOrbitLimits(e)})},s=n.getEngine(),c=this._loadingOptions.useSogTextures;c&&!s.isWebGPU&&s.version<2&&(l.Warn(`SPLATFileLoader: useSogTextures requires WebGL2 or WebGPU. Falling back to CPU path.`),c=!1);let u=c?J:nn;if(typeof r==`string`){let e=JSON.parse(r);if(e&&e.means&&e.scales&&e.quats&&e.sh0)return new Promise((t,r)=>{u(e,i,n).then(e=>{o(e),t(a)}).catch(e=>{r(Error(`Failed to parse SOG data.`,{cause:e}))})})}let f=r instanceof ArrayBuffer?new Uint8Array(r):r;if(f[0]===80&&f[1]===75)return new Promise((e,t)=>{this._unzipWithFFlateAsync(f).then(r=>{u(r,i,n).then(t=>{o(t),e(a)}).catch(e=>{t(Error(`Failed to parse SOG zip data.`,{cause:e}))})})});let p=e=>{t._ConvertPLYToSplat(r).then(r=>{switch(r.mode){case 0:n._executeWithBlockedEntityCollection(!!this._assetContainer,()=>{let e=this._loadingOptions.gaussianSplattingMesh??new R(`GaussianSplatting`,null,n,this._loadingOptions.keepInRam,this._loadingOptions.needsRotationScaleTextures);switch(e._parentContainer=this._assetContainer,a.push(e),e.updateData(r.data,r.sh,{flipY:!1},void 0,r.shDegree),e.scaling.y*=-1,r.chirality===`RightHanded`&&(e.scaling.y*=-1),r.upAxis){case`X`:e.rotation=new d(0,0,Math.PI/2);break;case`Y`:e.rotation=new d(0,0,Math.PI);break;case`Z`:e.rotation=new d(-Math.PI/2,Math.PI,0)}e.computeWorldMatrix(!0),e.safeOrbitCameraLimits=t._ExtractSafeOrbitLimits(r)});break;case 1:{let e=t._BuildPointCloud(n,r.data,this._assetContainer);e&&a.push(e);break}case 2:n._executeWithBlockedEntityCollection(!!this._assetContainer,()=>{if(r.faces)a.push(t._BuildMesh(n,r));else throw Error(`PLY mesh doesn't contain face informations.`)});break;default:throw Error(`Unsupported Splat mode`)}this.applyAutoCameraLimits(t._ExtractSafeOrbitLimits(r),n),e(a)})},m=f[0]===31&&f[1]===139,h=f[0]===78&&f[1]===71&&f[2]===83&&f[3]===80;if(!m&&!h)return new Promise(e=>{p(e)});let g=(e,r)=>{n._executeWithBlockedEntityCollection(!!this._assetContainer,()=>{let r=this._loadingOptions.gaussianSplattingMesh??new R(`GaussianSplatting`,null,n,this._loadingOptions.keepInRam,this._loadingOptions.needsRotationScaleTextures);e.trainedWithAntialiasing&&pr(r.material),r._parentContainer=this._assetContainer,a.push(r),r.updateData(e.data,e.sh,{flipY:!1},void 0,e.shDegree),this._loadingOptions.flipY||(r.scaling.y*=-1,r.computeWorldMatrix(!0));let i=t._ExtractSafeOrbitLimits(e);r.safeOrbitCameraLimits=i,this.applyAutoCameraLimits(i,n)}),r(a)};if(this._loadingOptions.spzLibraryUrl)return Ee(this._loadingOptions.spzLibraryUrl).then(e=>{let t=e.loadSpzFromBuffer(new Uint8Array(r),{to:e.CoordinateSystem.RUB});return De(t,n).then(e=>new Promise(t=>{g(e,t)}))});if(h)return Promise.reject(Error(`SPZ V4+ files (NGSP format) are not supported by the native fallback loader. Please provide a valid 'spzLibraryUrl' in the loading options to use the WASM-based SPZ library, or ensure WebAssembly is available in your environment.`));let _=new ReadableStream({start(e){e.enqueue(new Uint8Array(r)),e.close()}}),v=new DecompressionStream(`gzip`),y=_.pipeThrough(v);return new Promise(e=>{new Response(y).arrayBuffer().then(t=>{we(t,n,this._loadingOptions).then(t=>{g(t,e)})}).catch(()=>{p(e)})})}static _ExtractSafeOrbitLimits(e){return e.safeOrbitCameraRadiusMin===void 0&&e.safeOrbitCameraElevationMinMax===void 0?null:{radiusMin:e.safeOrbitCameraRadiusMin,elevationMinMax:e.safeOrbitCameraElevationMinMax}}applyAutoCameraLimits(e,t){if(!this._loadingOptions.disableAutoCameraLimits&&e&&t.activeCamera?.getClassName()===`ArcRotateCamera`){let n=t.activeCamera;e.elevationMinMax&&(n.lowerBetaLimit=Math.PI*.5-e.elevationMinMax[1],n.upperBetaLimit=Math.PI*.5-e.elevationMinMax[0]),e.radiusMin&&(n.lowerRadiusLimit=e.radiusMin)}}loadAssetContainerAsync(e,t,n){let r=new Ce(e);return this._assetContainer=r,this.importMeshAsync(null,e,t,n).then(e=>{for(let t of e.meshes)r.meshes.push(t);return this._assetContainer=null,r}).catch(e=>{throw this._assetContainer=null,e})}loadAsync(e,t,n){return this.importMeshAsync(null,e,t,n).then(()=>{})}static _ConvertPLYToSplat(e){let t=new Uint8Array(e),n=new TextDecoder().decode(t.slice(0,10240)),r=n.indexOf(`end_header
`);if(r<0||!n)return new Promise(t=>{t({mode:0,data:e,rawSplat:!0})});let i=parseInt(/element vertex (\d+)\n/.exec(n)[1]),a=/element face (\d+)\n/.exec(n),o=0;a&&(o=parseInt(a[1]));let s=/element chunk (\d+)\n/.exec(n),c=0;s&&(c=parseInt(s[1]));let u=0,d=0,f={double:8,int:4,uint:4,float:4,short:2,ushort:2,uint16:2,uchar:1,list:0},p={Vertex:0,Chunk:1,SH:2,Float_Tuple:3,Float:4,Uchar:5},m=p.Chunk,h=[],g=[],_=n.slice(0,r).split(`
`),v={};for(let t of _)if(t.startsWith(`property `)){let[,n,r]=t.split(` `);if(m==p.Chunk)g.push({name:r,type:n,offset:d}),d+=f[n];else if(m==p.Vertex)h.push({name:r,type:n,offset:u}),u+=f[n];else if(m==p.SH)h.push({name:r,type:n,offset:u});else if(m==p.Float_Tuple){let t=new DataView(e,d,f.float*2);v.safeOrbitCameraElevationMinMax=[t.getFloat32(0,!0),t.getFloat32(4,!0)]}else if(m==p.Float)v.safeOrbitCameraRadiusMin=new DataView(e,d,f.float).getFloat32(0,!0);else if(m==p.Uchar){let t=new DataView(e,d,f.uchar);r==`up_axis`?v.upAxis=t.getUint8(0)==0?`X`:t.getUint8(0)==1?`Y`:`Z`:r==`chirality`&&(v.chirality=t.getUint8(0)==0?`LeftHanded`:`RightHanded`)}f[n]||l.Warn(`Unsupported property type: ${n}.`)}else if(t.startsWith(`element `)){let[,e]=t.split(` `);e==`chunk`?m=p.Chunk:e==`vertex`?m=p.Vertex:e==`sh`?m=p.SH:e==`safe_orbit_camera_elevation_min_max_radians`?m=p.Float_Tuple:e==`safe_orbit_camera_radius_min`?m=p.Float:(e==`up_axis`||e==`chirality`)&&(m=p.Uchar)}let y=u,b=d;return R.ConvertPLYWithSHToSplatAsync(e).then(async t=>{let n=new DataView(e,r+11),a=b*c+y*i,s=[];if(o)for(let e=0;e<o;e++){let e=n.getUint8(a);if(e==3){a+=1;for(let t=0;t<e;t++){let e=n.getUint32(a+(2-t)*4,!0);s.push(e)}a+=12}}if(c)return await new Promise(e=>{e({mode:0,data:t.buffer,sh:t.sh,shDegree:t.shDegree,faces:s,hasVertexColors:!1,compressed:!0,rawSplat:!1})});let l=0,u=0,d=[`x`,`y`,`z`,`scale_0`,`scale_1`,`scale_2`,`opacity`,`rot_0`,`rot_1`,`rot_2`,`rot_3`],f=[`red`,`green`,`blue`,`f_dc_0`,`f_dc_1`,`f_dc_2`];for(let e=0;e<h.length;e++){let t=h[e];d.includes(t.name)&&l++,f.includes(t.name)&&u++}let p=l==d.length&&u>=3,m=o?2:+!p;return await new Promise(e=>{e({...v,mode:m,data:t.buffer,sh:t.sh,shDegree:t.shDegree,faces:s,hasVertexColors:!!u,compressed:!1,rawSplat:!1})})})}};$._DefaultLoadingOptions={keepInRam:!1,flipY:!1,needsRotationScaleTextures:!1,spzLibraryUrl:typeof WebAssembly==`object`?Te:void 0};var mr=!1;function hr(){mr||(mr=!0,_(new $))}export{hr as RegisterSPLATFileLoader,$ as SPLATFileLoader,ot as a,Ge as c,Ne as d,Ae as f,ut as i,ze as l,vt as n,$e as o,mt as r,Ye as s,fr as t,Ie as u};