import{J as r}from"./walk-FG9AnTXU.js";import"./preload-helper-CKb74FEL.js";import"./index-Clr05-Wl.js";import"./mission-BR7fgMp4.js";const e="passPixelShader",o=`varying vec2 vUV;uniform sampler2D textureSampler;
#define CUSTOM_FRAGMENT_DEFINITIONS
void main(void) 
{gl_FragColor=texture2D(textureSampler,vUV);}`;r.ShadersStore[e]||(r.ShadersStore[e]=o);const S={name:e,shader:o};export{S as passPixelShader};
