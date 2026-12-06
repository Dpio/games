import{J as r}from"./walk-FG9AnTXU.js";import"./helperFunctions-C8Fz5DAn.js";import"./preload-helper-CKb74FEL.js";import"./index-Clr05-Wl.js";import"./mission-BR7fgMp4.js";const e="rgbdDecodePixelShader",o=`varying vec2 vUV;uniform sampler2D textureSampler;
#include<helperFunctions>
#define CUSTOM_FRAGMENT_DEFINITIONS
void main(void) 
{gl_FragColor=vec4(fromRGBD(texture2D(textureSampler,vUV)),1.0);}`;r.ShadersStore[e]||(r.ShadersStore[e]=o);const S={name:e,shader:o};export{S as rgbdDecodePixelShader};
