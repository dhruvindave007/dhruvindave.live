(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,49550,e=>{"use strict";var t=e.i(43476),r=e.i(71645),i=e.i(90072),s=e.i(8560),a=i;class o extends a.Object3D{constructor(e=document.createElement("div")){super(),this.isCSS2DObject=!0,this.element=e,this.element.style.position="absolute",this.element.style.userSelect="none",this.element.setAttribute("draggable",!1),this.center=new a.Vector2(.5,.5),this.rotation2D=0,this.addEventListener("removed",function(){this.traverse(function(e){e.element&&e.element instanceof e.element.ownerDocument.defaultView.Element&&null!==e.element.parentNode&&e.element.remove()})})}copy(e,t){return super.copy(e,t),this.element=e.element.cloneNode(!0),this.center=e.center,this.rotation2D=e.rotation2D,this}}let n=new a.Vector3,l=new a.Matrix4,h=new a.Matrix4,d=new a.Vector3,u=new a.Vector3;class c{constructor(e={}){let t,r,i,s;const a=this,o={objects:new WeakMap},c=void 0!==e.element?e.element:document.createElement("div");c.style.overflow="hidden",this.domElement=c,this.sortObjects=!0,this.getSize=function(){return{width:t,height:r}},this.render=function(e,t){!0===e.matrixWorldAutoUpdate&&e.updateMatrixWorld(),null===t.parent&&!0===t.matrixWorldAutoUpdate&&t.updateMatrixWorld(),l.copy(t.matrixWorldInverse),h.multiplyMatrices(t.projectionMatrix,l),function e(t,r,l){if(!1===t.visible)return void function e(t){t.isCSS2DObject&&(t.element.style.display="none");for(let r=0,i=t.children.length;r<i;r++)e(t.children[r])}(t);if(t.isCSS2DObject){var p,f;n.setFromMatrixPosition(t.matrixWorld),n.applyMatrix4(h);let e=n.z>=-1&&n.z<=1&&!0===t.layers.test(l.layers),m=t.element;if(m.style.display=!0===e?"":"none",!0===e){t.onBeforeRender(a,r,l);let e=100*t.center.x,o=100*t.center.y;m.style.transformOrigin=`${e}% ${o}%`;let h=-t.rotation2D,d=n.x*i+i,u=-n.y*s+s;m.style.transform=`translate(${-e}%, ${-o}%) translate(${d}px, ${u}px) rotate(${h}rad)`,m.parentNode!==c&&c.appendChild(m),t.onAfterRender(a,r,l)}let g={distanceToCameraSquared:(p=l,f=t,d.setFromMatrixPosition(p.matrixWorld),u.setFromMatrixPosition(f.matrixWorld),d.distanceToSquared(u))};o.objects.set(t,g)}for(let i=0,s=t.children.length;i<s;i++)e(t.children[i],r,l)}(e,e,t),this.sortObjects&&function(e){let t,r=(t=[],e.traverseVisible(function(e){e.isCSS2DObject&&t.push(e)}),t).sort(function(e,t){return e.renderOrder!==t.renderOrder?t.renderOrder-e.renderOrder:o.objects.get(e).distanceToCameraSquared-o.objects.get(t).distanceToCameraSquared}),i=r.length;for(let e=0,t=r.length;e<t;e++)r[e].element.style.zIndex=i-e}(e)},this.setSize=function(e,a){t=e,r=a,i=t/2,s=r/2,c.style.width=e+"px",c.style.height=a+"px"}}}let p={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};var f=i;class m{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}let g=new f.OrthographicCamera(-1,1,1,-1,0,1);class v extends f.BufferGeometry{constructor(){super(),this.setAttribute("position",new f.Float32BufferAttribute([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new f.Float32BufferAttribute([0,2,0,0,2,0],2))}}let x=new v;class b{constructor(e){this._mesh=new f.Mesh(x,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,g)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class M extends m{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof i.ShaderMaterial?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=i.UniformsUtils.clone(e.uniforms),this.material=new i.ShaderMaterial({name:void 0!==e.name?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new b(this.material)}render(e,t,r){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=r.texture),this._fsQuad.material=this.material,this.renderToScreen?e.setRenderTarget(null):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil)),this._fsQuad.render(e)}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class w extends m{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,r){let i,s,a=e.getContext(),o=e.state;o.buffers.color.setMask(!1),o.buffers.depth.setMask(!1),o.buffers.color.setLocked(!0),o.buffers.depth.setLocked(!0),this.inverse?(i=0,s=1):(i=1,s=0),o.buffers.stencil.setTest(!0),o.buffers.stencil.setOp(a.REPLACE,a.REPLACE,a.REPLACE),o.buffers.stencil.setFunc(a.ALWAYS,i,0xffffffff),o.buffers.stencil.setClear(s),o.buffers.stencil.setLocked(!0),e.setRenderTarget(r),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),o.buffers.color.setLocked(!1),o.buffers.depth.setLocked(!1),o.buffers.color.setMask(!0),o.buffers.depth.setMask(!0),o.buffers.stencil.setLocked(!1),o.buffers.stencil.setFunc(a.EQUAL,1,0xffffffff),o.buffers.stencil.setOp(a.KEEP,a.KEEP,a.KEEP),o.buffers.stencil.setLocked(!0)}}class T extends m{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class C{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),void 0===t){const r=e.getSize(new i.Vector2);this._width=r.width,this._height=r.height,(t=new i.WebGLRenderTarget(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:i.HalfFloatType})).texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new M(p),this.copyPass.material.blending=i.NoBlending,this.timer=new i.Timer}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);-1!==t&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),void 0===e&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),r=!1;for(let t=0,i=this.passes.length;t<i;t++){let i=this.passes[t];if(!1!==i.enabled){if(i.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(t),i.render(this.renderer,this.writeBuffer,this.readBuffer,e,r),i.needsSwap){if(r){let t=this.renderer.getContext(),r=this.renderer.state.buffers.stencil;r.setFunc(t.NOTEQUAL,1,0xffffffff),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),r.setFunc(t.EQUAL,1,0xffffffff)}this.swapBuffers()}void 0!==w&&(i instanceof w?r=!0:i instanceof T&&(r=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(void 0===e){let t=this.renderer.getSize(new i.Vector2);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,(e=this.renderTarget1.clone()).setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let r=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(r,i),this.renderTarget2.setSize(r,i);for(let e=0;e<this.passes.length;e++)this.passes[e].setSize(r,i)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}let _={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#elif defined( CUSTOM_TONE_MAPPING )

				gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class S extends m{constructor(){super(),this.isOutputPass=!0,this.uniforms=i.UniformsUtils.clone(_.uniforms),this.material=new i.RawShaderMaterial({name:_.name,uniforms:this.uniforms,vertexShader:_.vertexShader,fragmentShader:_.fragmentShader}),this._fsQuad=new b(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,r){this.uniforms.tDiffuse.value=r.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},i.ColorManagement.getTransfer(this._outputColorSpace)===i.SRGBTransfer&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===i.LinearToneMapping?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===i.ReinhardToneMapping?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===i.CineonToneMapping?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===i.ACESFilmicToneMapping?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===i.AgXToneMapping?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===i.NeutralToneMapping?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===i.CustomToneMapping&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),!0===this.renderToScreen?e.setRenderTarget(null):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil)),this._fsQuad.render(e)}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class y extends m{constructor(e,t,r=null,s=null,a=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=r,this.clearColor=s,this.clearAlpha=a,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new i.Color}render(e,t,r){let i,s,a=e.autoClear;e.autoClear=!1,null!==this.overrideMaterial&&(s=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),null!==this.clearColor&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),null!==this.clearAlpha&&(i=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),!0==this.clearDepth&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:r),!0===this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),null!==this.clearColor&&e.setClearColor(this._oldClearColor),null!==this.clearAlpha&&e.setClearAlpha(i),null!==this.overrideMaterial&&(this.scene.overrideMaterial=s),e.autoClear=a}}let P={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new i.Color(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};class R extends m{constructor(e,t=1,r,s){super(),this.strength=t,this.radius=r,this.threshold=s,this.resolution=void 0!==e?new i.Vector2(e.x,e.y):new i.Vector2(256,256),this.clearColor=new i.Color(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let a=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new i.WebGLRenderTarget(a,o,{type:i.HalfFloatType,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let e=0;e<this.nMips;e++){const t=new i.WebGLRenderTarget(a,o,{type:i.HalfFloatType,depthBuffer:!1});t.texture.name="UnrealBloomPass.h"+e,t.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(t);const r=new i.WebGLRenderTarget(a,o,{type:i.HalfFloatType,depthBuffer:!1});r.texture.name="UnrealBloomPass.v"+e,r.texture.generateMipmaps=!1,this.renderTargetsVertical.push(r),a=Math.round(a/2),o=Math.round(o/2)}this.highPassUniforms=i.UniformsUtils.clone(P.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new i.ShaderMaterial({uniforms:this.highPassUniforms,vertexShader:P.vertexShader,fragmentShader:P.fragmentShader}),this.separableBlurMaterials=[];const n=[6,10,14,18,22];a=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let e=0;e<this.nMips;e++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(n[e])),this.separableBlurMaterials[e].uniforms.invSize.value=new i.Vector2(1/a,1/o),a=Math.round(a/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1,this.compositeMaterial.uniforms.bloomFactors.value=[1,.8,.6,.4,.2],this.bloomTintColors=[new i.Vector3(1,1,1),new i.Vector3(1,1,1),new i.Vector3(1,1,1),new i.Vector3(1,1,1),new i.Vector3(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=i.UniformsUtils.clone(p.uniforms),this.blendMaterial=new i.ShaderMaterial({uniforms:this.copyUniforms,vertexShader:p.vertexShader,fragmentShader:p.fragmentShader,premultipliedAlpha:!0,blending:i.AdditiveBlending,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new i.Color,this._oldClearAlpha=1,this._basic=new i.MeshBasicMaterial,this._fsQuad=new b(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let r=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(r,s);for(let e=0;e<this.nMips;e++)this.renderTargetsHorizontal[e].setSize(r,s),this.renderTargetsVertical[e].setSize(r,s),this.separableBlurMaterials[e].uniforms.invSize.value=new i.Vector2(1/r,1/s),r=Math.round(r/2),s=Math.round(s/2)}render(e,t,r,i,s){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),s&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=r.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=r.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let o=this.renderTargetBright;for(let t=0;t<this.nMips;t++)this._fsQuad.material=this.separableBlurMaterials[t],this.separableBlurMaterials[t].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[t].uniforms.direction.value=R.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[t]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[t].uniforms.colorTexture.value=this.renderTargetsHorizontal[t].texture,this.separableBlurMaterials[t].uniforms.direction.value=R.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[t]),e.clear(),this._fsQuad.render(e),o=this.renderTargetsVertical[t];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?e.setRenderTarget(null):e.setRenderTarget(r),this._fsQuad.render(e),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=a}_getSeparableBlurMaterial(e){let t=[],r=e/3;for(let i=0;i<e;i++)t.push(.39894*Math.exp(-.5*i*i/(r*r))/r);let s=[],a=[];for(let r=1;r<e;r+=2){let i=t[r],o=r+1<e?t[r+1]:0,n=i+o;s.push((r*i+(r+1)*o)/n),a.push(n)}return new i.ShaderMaterial({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new i.Vector2(.5,.5)},direction:{value:new i.Vector2(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:s},gaussianWeights:{value:a}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new i.ShaderMaterial({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}}R.BlurDirectionX=new i.Vector2(1,0),R.BlurDirectionY=new i.Vector2(0,1);let E="#09090b",A={idle:new i.Color("#cbd5e1"),change:new i.Color("#60a5fa"),impact:new i.Color("#f59e0b"),fix:new i.Color("#22c55e")},B=new i.Color("#71717a");e.s(["HeroScene",0,function({city:e,change:a,onPhase:n,className:l}){let h=(0,r.useRef)(null),d=(0,r.useRef)(n);return(0,r.useEffect)(()=>{d.current=n},[n]),(0,r.useEffect)(()=>{let t,r,n,l,u=h.current;if(!u)return;let p=window.matchMedia("(prefers-reduced-motion: reduce)").matches,f=()=>Math.max(1,u.clientWidth),m=()=>Math.max(1,u.clientHeight);try{t=new s.WebGLRenderer({antialias:!0,powerPreference:"high-performance"})}catch{return}t.setPixelRatio(Math.min(window.devicePixelRatio,1.75)),t.setSize(f(),m()),t.toneMapping=i.ACESFilmicToneMapping,t.toneMappingExposure=1.05,t.domElement.style.display="block",u.appendChild(t.domElement);let g=new c;g.setSize(f(),m()),Object.assign(g.domElement.style,{position:"absolute",inset:"0",pointerEvents:"none"}),u.appendChild(g.domElement);let v=Math.max(e.size.w,e.size.d),x=new i.Scene;x.background=new i.Color(E),x.fog=new i.FogExp2(E,.65/(2.2*v));let b=new i.PerspectiveCamera(34,f()/m(),.1,20*v);x.add(new i.HemisphereLight("#9fb2d8","#08080b",1.5));let M=new i.DirectionalLight("#e6ecff",1.7);M.position.set(-v,1.6*v,.8*v),x.add(M);let w=new i.DirectionalLight("#7dd3fc",.9);w.position.set(v,.6*v,-(1.4*v)),x.add(w);let T=new i.Mesh(new i.PlaneGeometry(12*v,12*v),new i.MeshStandardMaterial({color:"#0b0b0e",roughness:1}));T.rotation.x=-Math.PI/2,T.position.y=-.3,x.add(T);let _=new i.GridHelper(6*v,Math.round(6*v/3.2),"#27272a","#18181b");_.material.transparent=!0,_.material.opacity=.55,_.position.y=-.28,x.add(_);let P=new i.MeshStandardMaterial({color:"#131317",roughness:.9}),F=new i.LineBasicMaterial({color:"#3f3f46",transparent:!0,opacity:.6});for(let t of e.districts){let e=new i.Mesh(new i.BoxGeometry(t.w,.3,t.d),P);e.position.set(t.x+t.w/2,-.15,t.z+t.d/2),x.add(e);let r=new i.LineSegments(new i.EdgesGeometry(e.geometry),F);r.position.copy(e.position),x.add(r)}let D=function(){let e,t=document.createElement("canvas");t.width=t.height=64;let r=t.getContext("2d");r.fillStyle="#000",r.fillRect(0,0,64,64);let s=(e=7,()=>{let t=e=e+0x6d2b79f5>>>0;return t=Math.imul(t^t>>>15,1|t),(((t^=t+Math.imul(t^t>>>7,61|t))^t>>>14)>>>0)/0x100000000});for(let e=0;e<8;e++)for(let t=0;t<4;t++).45>s()||(r.fillStyle=`rgba(255,255,255,${.35+.65*s()})`,r.fillRect(16*t+4,8*e+2,8,4));let a=new i.CanvasTexture(t);return a.wrapS=a.wrapT=i.RepeatWrapping,a.colorSpace=i.SRGBColorSpace,a}(),U=((r=document.createElement("canvas")).width=r.height=64,(l=(n=r.getContext("2d")).createRadialGradient(32,32,0,32,32,32)).addColorStop(0,"rgba(255,255,255,1)"),l.addColorStop(.25,"rgba(255,255,255,0.6)"),l.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=l,n.fillRect(0,0,64,64),new i.CanvasTexture(r)),z=new Map,N=Math.max(4,...e.buildings.map(e=>e.h)),O=new Set([a.source,...a.fixUnits.map(e=>e.file)]);for(let t of e.buildings){let e,r=new i.BoxGeometry(1.84,t.h,1.84);r.translate(0,t.h/2,0);let s=D.clone();s.repeat.set(1,Math.max(1,t.h/3)),s.needsUpdate=!0;let a=new i.MeshStandardMaterial({color:"#383842",roughness:.5,metalness:.35,emissive:A.idle.clone(),emissiveMap:s,emissiveIntensity:.4}),n=new i.Mesh(r,a);n.position.set(t.x,0,t.z),x.add(n);let l=new i.LineBasicMaterial({color:B.clone(),transparent:!0,opacity:.55}),h=new i.LineSegments(new i.EdgesGeometry(r),l);h.position.copy(n.position),x.add(h);let d=new i.MeshBasicMaterial({color:A.idle.clone(),transparent:!0,opacity:0,depthWrite:!1}),u=new i.Mesh(new i.PlaneGeometry(1.84,1.84),d);if(u.rotation.x=-Math.PI/2,u.position.set(t.x,t.h+.02,t.z),x.add(u),O.has(t.path)){(e=document.createElement("div")).className="px-1.5 py-0.5 rounded-md border text-[10px] font-semibold whitespace-nowrap select-none transition-[opacity,color,border-color,background-color] duration-500 bg-zinc-950/80 border-zinc-700 text-zinc-200 backdrop-blur-sm",e.style.opacity="0",e.textContent=t.path.split("/").pop()??t.path;let r=new o(e);r.center.set(.5,1.4),r.position.set(t.x,t.h,t.z),x.add(r)}z.set(t.path,{mat:a,edge:l,cap:d,top:new i.Vector3(t.x,t.h,t.z),state:"idle",label:e})}let L=new i.LineBasicMaterial({color:"#3f3f46",transparent:!0,opacity:.45}),V=[];for(let t of e.links){let e=z.get(t.from)?.top,r=z.get(t.to)?.top;if(!e||!r)continue;let s=e.clone().lerp(r,.5);s.y=Math.max(e.y,r.y)+1.5+.3*e.distanceTo(r);let a=new i.QuadraticBezierCurve3(e.clone(),s,r.clone());x.add(new i.Line(new i.BufferGeometry().setFromPoints(a.getPoints(24)),L)),V.push(a)}let I=Math.min(70,2*V.length),G=new Float32Array(3*I),W=Array.from({length:I},(e,t)=>({curve:V[t%Math.max(1,V.length)],t:.137*t%1,speed:.12+7919*t%100/600})),k=new i.BufferGeometry;k.setAttribute("position",new i.BufferAttribute(G,3));let H=new i.Points(k,new i.PointsMaterial({color:"#a1a1aa",size:.55,map:U,transparent:!0,depthWrite:!1,blending:i.AdditiveBlending,sizeAttenuation:!0}));V.length&&x.add(H);let Q=new i.Vector3(0,N+7,0),j=new i.MeshStandardMaterial({color:"#052e16",emissive:A.fix,emissiveIntensity:2,transparent:!0,opacity:0}),$=new i.Mesh(new i.OctahedronGeometry(.9,0),j);$.position.copy(Q),x.add($);let K=[...a.fixUnits].sort((e,t)=>e.wave-t.wave),X=Math.max(1,...K.map(e=>e.wave)),q=e=>K.filter(t=>t.wave===e),Y=3+(X-1)*1.7+1+.4+.9,J=Y+(X-1)*1.9+1.1+.6+.4+.4,Z=J+4.2,ee=[],et=(e,t,r,s,a)=>{let o=t.clone().lerp(r,.5);o.y=Math.max(t.y,r.y)+3+.35*t.distanceTo(r);let n=new i.QuadraticBezierCurve3(t.clone(),o,r.clone()),l="impact"===a?A.impact:A.fix,h=new i.Line(new i.BufferGeometry().setFromPoints(n.getPoints(48)),new i.LineBasicMaterial({color:l,transparent:!0,opacity:.9,blending:i.AdditiveBlending,depthWrite:!1}));h.geometry.setDrawRange(0,0);let d=new i.Sprite(new i.SpriteMaterial({map:U,color:l,transparent:!0,depthWrite:!1,blending:i.AdditiveBlending}));d.scale.setScalar("impact"===a?1.6:1.3),d.visible=!1,x.add(h,d),ee.push({unit:e,curve:n,line:h,head:d,start:s,kind:a})},er=z.get(a.source)?.top??new i.Vector3;for(let e=1;e<=X;e++)q(e).forEach((t,r)=>{let i=z.get(t.file)?.top;i&&t.file!==a.source&&et(t.file,er,i,3+(e-1)*1.7+.18*r,"impact")});let ei=new Map;for(let e=1;e<=X;e++)q(e).forEach((t,r)=>{let s=z.get(t.file)?.top;if(!s)return;let a=Y+(e-1)*1.9+.22*r;et(t.file,Q,s.clone().add(new i.Vector3(0,.4,0)),a,"fix"),ei.set(t.file,a+1.1+.5)});let es=[],ea=new i.RingGeometry(.92,1,64),eo=(e,t,r,s,a,o=1.6)=>{let n=new i.Mesh(ea,new i.MeshBasicMaterial({color:r,transparent:!0,opacity:0,depthWrite:!1,blending:i.AdditiveBlending,side:i.DoubleSide}));n.rotation.x=-Math.PI/2,n.position.set(e,.02,t),n.visible=!1,x.add(n),es.push({mesh:n,start:s,size:a,life:o})};for(let e of(eo(er.x,er.z,A.change,1.2,9),ee)){let t=z.get(e.unit).top;"impact"===e.kind&&eo(t.x,t.z,A.impact,e.start+1,5)}for(let[e,t]of ei){let r=z.get(e).top;eo(r.x,r.z,A.fix,t,4,1.2)}eo(0,0,A.fix,J,.9*v,2.6);let en=(e,t)=>{if(t>=Z-.8)return"idle";if(ei.has(e)&&t>=ei.get(e))return"fix";if(e===a.source)return t>=J?"fix":t>=1.2?"change":"idle";let r=ee.find(t=>"impact"===t.kind&&t.unit===e);return r&&t>=r.start+1?"impact":"idle"},el=new i.Vector3(0,.22*N,0),eh=2.05*v+14,ed=Math.PI/4,eu={x:0,y:0,sx:0,sy:0},ec=e=>{let t=u.getBoundingClientRect();eu.x=(e.clientX-t.left)/t.width*2-1,eu.y=(e.clientY-t.top)/t.height*2-1};window.addEventListener("pointermove",ec,{passive:!0});let ep=new C(t);ep.addPass(new y(x,b));let ef=new R(new i.Vector2(f(),m()),.85,.55,.18);ep.addPass(ef),ep.addPass(new S);let em=new ResizeObserver(()=>{b.aspect=f()/m(),b.updateProjectionMatrix(),t.setSize(f(),m()),ep.setSize(f(),m()),g.setSize(f(),m()),eb||ev(0)});em.observe(u);let eg=null,ev=e=>{let t,r,i,s,a,o=p?3+(X-1)*1.7+1+.2:ex.elapsedTime%Z,n=o>=Z-.8?"idle":o>=J?"pr":o>=Y?"fix":o>=3?"impact":o>=1.2?"change":"idle";n!==eg&&(eg=n,d.current?.(n));let l=p?1:1-Math.exp(-(5*e));for(let[e,t]of z){let r=en(e,o);t.state=r;let i=A[r];t.mat.emissive.lerp(i,l),t.mat.emissiveIntensity+=(("idle"===r?.4:1.5)-t.mat.emissiveIntensity)*l,t.edge.color.lerp("idle"===r?B:i,l),t.edge.opacity+=(("idle"===r?.55:1)-t.edge.opacity)*l,t.cap.color.lerp(i,l),t.cap.opacity+=(.85*("idle"!==r)-t.cap.opacity)*l,t.label&&(t.label.style.opacity="idle"===r?"0":"1",t.label.style.color="idle"===r?"":`#${i.getHexString()}`,t.label.style.borderColor="idle"===r?"":`#${i.getHexString()}66`)}for(let e of ee){let t=(o-e.start)/1,r="impact"===e.kind?o<Y+.3:o<J+.6;if(t<=0||!r||o>=Z-.8){e.line.geometry.setDrawRange(0,0),e.head.visible=!1;continue}let i=Math.min(1,t),s=1-Math.pow(1-i,3);e.line.geometry.setDrawRange(0,Math.max(2,Math.round(49*s))),e.line.material.opacity=i<1?.95:"impact"===e.kind?.35:.25,e.head.visible=i<1,i<1&&e.head.position.copy(e.curve.getPoint(s))}for(let e of es){let t=(o-e.start)/e.life,r=t>0&&t<1&&!p;e.mesh.visible=r,r&&(e.mesh.scale.setScalar(.5+t*e.size),e.mesh.material.opacity=(1-t)*.8)}let h=o>=Y-.6&&o<J+1.5;j.opacity+=(!!h-j.opacity)*l,$.visible=j.opacity>.02,$.rotation.y+=1.2*e,$.position.y=Q.y+.25*Math.sin(2*ex.elapsedTime),W.forEach((t,r)=>{t.t=(t.t+e*t.speed)%1;let i=t.curve?.getPoint(t.t);i&&G.set([i.x,i.y,i.z],3*r)}),k.attributes.position.needsUpdate=!0,p||(ed+=.045*e),eu.sx+=(eu.x-eu.sx)*.04,eu.sy+=(eu.y-eu.sy)*.04,t=ed+.25*eu.sx,r=.5+.08*eu.sy,s=eh*((i=f()/m())>1.2?1:Math.max(.8,.95/i)),b.position.set(el.x+s*Math.cos(r)*Math.sin(t),el.y+s*Math.sin(r),el.z+s*Math.cos(r)*Math.cos(t)),b.lookAt(el),(a=i>1.2?Math.min(.22,(i-1.2)*.25+.1):0)?b.setViewOffset(f(),m(),-f()*a,0,f(),m()):b.clearViewOffset(),ep.render(e),g.render(x,b)},ex=new i.Clock(!1),eb=!1,eM=0,ew=()=>{ev(Math.min(ex.getDelta(),.05)),eM=requestAnimationFrame(ew)},eT=()=>{eb||p||(eb=!0,ex.start(),eM=requestAnimationFrame(ew))},eC=()=>{eb=!1,cancelAnimationFrame(eM),ex.stop()},e_=!0,eS=new IntersectionObserver(([e])=>{(e_=e.isIntersecting)&&!document.hidden?eT():eC()});eS.observe(u);let ey=()=>document.hidden||!e_?eC():eT();return document.addEventListener("visibilitychange",ey),p?(ex.start(),ev(0)):eT(),()=>{eC(),eS.disconnect(),em.disconnect(),document.removeEventListener("visibilitychange",ey),window.removeEventListener("pointermove",ec),x.traverse(e=>{e.geometry?.dispose();let t=e.material;Array.isArray(t)?t.forEach(e=>e.dispose()):t?.dispose()}),D.dispose(),U.dispose(),ep.dispose(),t.dispose(),t.domElement.remove(),g.domElement.remove()}},[e,a]),(0,t.jsx)("div",{ref:h,className:l,"aria-hidden":"true"})}],49550)},91497,e=>{e.n(e.i(49550))}]);