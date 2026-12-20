import{B as e,G as t,O as n,R as r,U as i,W as a,k as o}from"./CanvasPool-BKDE80UW.js";import{a as s,i as c,n as l,o as u,t as d}from"./BufferResource-DlH9cUDb.js";var f={f32:4,i32:4,"vec2<f32>":8,"vec3<f32>":12,"vec4<f32>":16,"vec2<i32>":8,"vec3<i32>":12,"vec4<i32>":16,u32:4,"vec2<u32>":8,"vec3<u32>":12,"vec4<u32>":16,"mat2x2<f32>":32,"mat3x3<f32>":48,"mat4x4<f32>":64};function p(e){let t=e.map(e=>({data:e,offset:0,size:0})),n=0,r=0;for(let e=0;e<t.length;e++){let i=t[e];if(!(n=f[i.data.type]))throw Error(`Unknown type ${i.data.type}`);i.data.size>1&&(n=Math.max(n,16)*i.data.size);let a=n===12?16:n;i.size=n;let o=r%16;o>0&&16-o<a?r+=(16-o)%16:r+=(n-o%n)%n,i.offset=r,r+=n}return r=Math.ceil(r/16)*16,{uboElements:t,size:r}}function m(e,t){let n=Math.max(f[e.data.type]/16,1),r=e.data.value.length/e.data.size,i=(4-r%4)%4,a=e.data.type.indexOf(`i32`)>=0?`dataInt32`:`data`;return`
        v = uv.${e.data.name};
        offset += ${t};

        arrayOffset = offset;

        t = 0;

        for(var i=0; i < ${e.data.size*n}; i++)
        {
            for(var j = 0; j < ${r}; j++)
            {
                ${a}[arrayOffset++] = v[t++];
            }
            ${i===0?``:`arrayOffset += ${i};`}
        }
    `}function h(e){return c(e,l,m)}var g=class extends u{constructor(){super({createUboElements:p,generateUboSync:h})}};g.extension={type:[t.WebGLSystem],name:`ubo`};var _=class extends a{constructor(e,t){super(),this._resourceType=`textureView`,this._resourceId=i(`resource`),this.source=e,this.viewDescriptor=t,this._onChange=this._onChange.bind(this),this._onDestroy=this._onDestroy.bind(this),this.source.on(`change`,this._onChange),this.source.on(`destroy`,this._onDestroy)}_onChange(){this.emit(`change`,this)}_onDestroy(){this.destroy()}get destroyed(){return this.source.destroyed}destroy(){this.source&&(this.source.off(`change`,this._onChange),this.source.off(`destroy`,this._onDestroy)),this.emit(`destroy`,this),this.removeAllListeners()}};function v(e){let t={};for(let n in e)t[e[n]]=n;return t}function y(e,t){let n=[],i=[`
        var g = s.groups;
        var sS = r.shader;
        var p = s.glProgram;
        var ugS = r.uniformGroup;
        var resources;
    `],a=!1,s=0,c=t._getProgramData(e.glProgram);for(let l in e.groups){let u=e.groups[l],f=u.layout?v(u.layout):e._uniformBindMap[l];n.push(`
            resources = g[${l}].resources;
        `);for(let l in u.resources){let p=u.resources[l];if(p instanceof r&&!p.ubo)n.push(`
                    ugS.updateUniformGroup(resources[${l}], p, sD);
                `);else if(p instanceof r||p instanceof d){let t=f[Number(l)];e.glProgram._uniformBlockData[t]&&n.push(`
                        sS.bindUniformBlock(
                            resources[${l}],
                            '${t}'
                        );
                    `)}else if(p instanceof o||p instanceof _){let e=f[Number(l)],r=c.uniformData[e];r&&(a||(a=!0,i.push(`
                        var tS = r.texture;
                        `)),t._gl.uniform1i(r.location,s),n.push(`
                        tS.bind(resources[${l}], ${s});
                    `),s++)}}}let l=[...i,...n].join(`
`);return Function(`r`,`s`,`sD`,l)}var b=class{constructor(e,t){this.program=e,this.uniformData=t,this.uniformGroups={},this.uniformDirtyGroups={}}destroy(){this.uniformData=null,this.uniformGroups=null,this.uniformDirtyGroups=null,this.program=null}};function x(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}function S(e){let t=Array(e);for(let e=0;e<t.length;e++)t[e]=!1;return t}function C(e,t){switch(e){case`float`:return 0;case`vec2`:return new Float32Array(2*t);case`vec3`:return new Float32Array(3*t);case`vec4`:return new Float32Array(4*t);case`int`:case`uint`:case`sampler2D`:case`sampler2DArray`:case`sampler3D`:return 0;case`ivec2`:return new Int32Array(2*t);case`ivec3`:return new Int32Array(3*t);case`ivec4`:return new Int32Array(4*t);case`uvec2`:return new Uint32Array(2*t);case`uvec3`:return new Uint32Array(3*t);case`uvec4`:return new Uint32Array(4*t);case`bool`:return!1;case`bvec2`:return S(2*t);case`bvec3`:return S(3*t);case`bvec4`:return S(4*t);case`mat2`:return new Float32Array([1,0,0,1]);case`mat3`:return new Float32Array([1,0,0,0,1,0,0,0,1]);case`mat4`:return new Float32Array([1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1])}return null}var w=null,T={FLOAT:`float`,FLOAT_VEC2:`vec2`,FLOAT_VEC3:`vec3`,FLOAT_VEC4:`vec4`,INT:`int`,INT_VEC2:`ivec2`,INT_VEC3:`ivec3`,INT_VEC4:`ivec4`,UNSIGNED_INT:`uint`,UNSIGNED_INT_VEC2:`uvec2`,UNSIGNED_INT_VEC3:`uvec3`,UNSIGNED_INT_VEC4:`uvec4`,BOOL:`bool`,BOOL_VEC2:`bvec2`,BOOL_VEC3:`bvec3`,BOOL_VEC4:`bvec4`,FLOAT_MAT2:`mat2`,FLOAT_MAT3:`mat3`,FLOAT_MAT4:`mat4`,SAMPLER_2D:`sampler2D`,INT_SAMPLER_2D:`sampler2D`,UNSIGNED_INT_SAMPLER_2D:`sampler2D`,SAMPLER_2D_SHADOW:`sampler2DShadow`,SAMPLER_CUBE:`samplerCube`,INT_SAMPLER_CUBE:`samplerCube`,UNSIGNED_INT_SAMPLER_CUBE:`samplerCube`,SAMPLER_CUBE_SHADOW:`samplerCubeShadow`,SAMPLER_2D_ARRAY:`sampler2DArray`,INT_SAMPLER_2D_ARRAY:`sampler2DArray`,UNSIGNED_INT_SAMPLER_2D_ARRAY:`sampler2DArray`,SAMPLER_2D_ARRAY_SHADOW:`sampler2DArrayShadow`,SAMPLER_3D:`sampler3D`,INT_SAMPLER_3D:`sampler3D`,UNSIGNED_INT_SAMPLER_3D:`sampler3D`},E={float:`float32`,vec2:`float32x2`,vec3:`float32x3`,vec4:`float32x4`,int:`sint32`,ivec2:`sint32x2`,ivec3:`sint32x3`,ivec4:`sint32x4`,uint:`uint32`,uvec2:`uint32x2`,uvec3:`uint32x3`,uvec4:`uint32x4`,bool:`uint32`,bvec2:`uint32x2`,bvec3:`uint32x3`,bvec4:`uint32x4`};function D(e,t){if(!w){let t=Object.keys(T);w={};for(let n=0;n<t.length;++n){let r=t[n];w[e[r]]=T[r]}}return w[t]}function O(e,t){return E[D(e,t)]||`float32`}function k(e,t,r=!1){let i={},a=t.getProgramParameter(e,t.ACTIVE_ATTRIBUTES);for(let r=0;r<a;r++){let a=t.getActiveAttrib(e,r);if(a.name.startsWith(`gl_`))continue;let o=O(t,a.type);i[a.name]={location:0,format:o,stride:n(o).stride,offset:0,instance:!1,start:0}}let o=Object.keys(i);if(r){o.sort((e,t)=>e>t?1:-1);for(let n=0;n<o.length;n++)i[o[n]].location=n,t.bindAttribLocation(e,n,o[n]);t.linkProgram(e)}else for(let n=0;n<o.length;n++)i[o[n]].location=t.getAttribLocation(e,o[n]);return i}function A(e,t,n=0){if(!t.ACTIVE_UNIFORM_BLOCKS)return{};let r={},i=t.getProgramParameter(e,t.ACTIVE_UNIFORM_BLOCKS);for(let a=0;a<i;a++){let i=t.getActiveUniformBlockName(e,a),o=t.getUniformBlockIndex(e,i),s=t.getActiveUniformBlockParameter(e,a,t.UNIFORM_BLOCK_DATA_SIZE);r[i]={name:i,index:o,binding:o+n,size:s}}return r}function j(e,t){let n={},r=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<r;i++){let r=t.getActiveUniform(e,i),a=r.name.replace(/\[.*?\]$/,``),o=!!r.name.match(/\[.*?\]$/),s=D(t,r.type);n[a]={name:a,index:i,type:s,size:r.size,isArray:o,value:C(s,r.size)}}return n}function M(e,t){let n=e.getShaderSource(t);if(n===null){console.error(`PixiJS Error: Could not retrieve shader source (WebGL context may be lost).`);return}let r=n.split(`
`).map((e,t)=>`${t}: ${e}`),i=e.getShaderInfoLog(t)??``,a=i.split(`
`),o={},s=a.map(e=>parseFloat(e.replace(/^ERROR\: 0\:([\d]+)\:.*$/,`$1`))).filter(e=>e&&!o[e]?(o[e]=!0,!0):!1),c=[``];s.forEach(e=>{r[e-1]=`%c${r[e-1]}%c`,c.push(`background: #FF0000; color:#FFFFFF; font-size: 10px`,`font-size: 10px`)}),c[0]=r.join(`
`),console.error(i),console.groupCollapsed(`click to view full shader code`),console.warn(...c),console.groupEnd()}function N(e,t,n,r){e.getProgramParameter(t,e.LINK_STATUS)||(e.getShaderParameter(n,e.COMPILE_STATUS)||M(e,n),e.getShaderParameter(r,e.COMPILE_STATUS)||M(e,r),console.error(`PixiJS Error: Could not initialize shader.`),e.getProgramInfoLog(t)!==``&&console.warn(`PixiJS Warning: gl.getProgramInfoLog()`,e.getProgramInfoLog(t)))}function P(t,n){let r=x(t,t.VERTEX_SHADER,n.vertex),i=x(t,t.FRAGMENT_SHADER,n.fragment),a=t.createProgram();t.attachShader(a,r),t.attachShader(a,i);let o=n.transformFeedbackVaryings;o&&(typeof t.transformFeedbackVaryings==`function`?t.transformFeedbackVaryings(a,o.names,o.bufferMode===`separate`?t.SEPARATE_ATTRIBS:t.INTERLEAVED_ATTRIBS):e(`TransformFeedback is not supported but TransformFeedbackVaryings are given.`)),t.linkProgram(a),t.getProgramParameter(a,t.LINK_STATUS)||N(t,a,r,i),n._attributeData=k(a,t,!/^[ \t]*#[ \t]*version[ \t]+300[ \t]+es[ \t]*$/m.test(n.vertex)),n._uniformData=j(a,t),n._uniformBlockData=A(a,t,+!!o);for(let e in n._uniformBlockData){let{index:r,binding:i}=n._uniformBlockData[e];t.uniformBlockBinding(a,r,i)}t.deleteShader(r),t.deleteShader(i);let s={};for(let e in n._uniformData){let r=n._uniformData[e];s[e]={location:t.getUniformLocation(a,e),value:C(r.type,r.size)}}return new b(a,s)}var F={textureCount:0},I=class{constructor(e){this._activeProgram=null,this._programDataHash=Object.create(null),this._shaderSyncFunctions=Object.create(null),this._renderer=e}contextChange(e){this._gl=e,this._programDataHash=Object.create(null),this._shaderSyncFunctions=Object.create(null),this._activeProgram=null}bind(e,t){if(this._setProgram(e.glProgram),t)return;F.textureCount=0;let n=this._shaderSyncFunctions[e.glProgram._key];n||=this._shaderSyncFunctions[e.glProgram._key]=this._generateShaderSync(e,this),n(this._renderer,e,F)}updateUniformGroup(e){this._renderer.uniformGroup.updateUniformGroup(e,this._activeProgram,F)}bindUniformBlock(t,n){let r=this._renderer.buffer,{binding:i}=this._activeProgram._uniformBlockData[n],a=t._bufferResource;a||this._renderer.ubo.updateUniformGroup(t);let o=r.updateBuffer(t.buffer);if(!a){r.bindBufferBase(o,i);return}let{offset:s,size:c}=t;if(s===0&&(c===void 0||c===o.byteLength)){r.bindBufferBase(o,i);return}let l=this._renderer.limits.minUniformBufferOffsetAlignment;s%l!==0&&e(`[GlShaderSystem] uniform block "${n}" has a BufferResource offset of ${s}, which is not a multiple of renderer.limits.minUniformBufferOffsetAlignment (${l}). WebGL will not bind it.`),r.bindBufferRange(o,i,s,c)}_setProgram(e){if(this._activeProgram===e)return;this._activeProgram=e;let t=this._getProgramData(e);this._gl.useProgram(t.program),this._renderer.renderTarget.adaptor.setFragmentOutputs(e)}_getProgramData(e){return this._programDataHash[e._key]||this._createProgramData(e)}_createProgramData(e){let t=e._key;return this._programDataHash[t]=P(this._gl,e),this._programDataHash[t]}destroy(){for(let e of Object.keys(this._programDataHash))this._programDataHash[e].destroy();this._programDataHash=null,this._shaderSyncFunctions=null,this._activeProgram=null,this._renderer=null,this._gl=null}_generateShaderSync(e,t){return y(e,t)}resetState(){this._activeProgram=null}};I.extension={type:[t.WebGLSystem],name:`shader`};var L={f32:`if (cv !== v) {
            cu.value = v;
            gl.uniform1f(location, v);
        }`,"vec2<f32>":`if (cv[0] !== v[0] || cv[1] !== v[1]) {
            cv[0] = v[0];
            cv[1] = v[1];
            gl.uniform2f(location, v[0], v[1]);
        }`,"vec3<f32>":`if (cv[0] !== v[0] || cv[1] !== v[1] || cv[2] !== v[2]) {
            cv[0] = v[0];
            cv[1] = v[1];
            cv[2] = v[2];
            gl.uniform3f(location, v[0], v[1], v[2]);
        }`,"vec4<f32>":`if (cv[0] !== v[0] || cv[1] !== v[1] || cv[2] !== v[2] || cv[3] !== v[3]) {
            cv[0] = v[0];
            cv[1] = v[1];
            cv[2] = v[2];
            cv[3] = v[3];
            gl.uniform4f(location, v[0], v[1], v[2], v[3]);
        }`,i32:`if (cv !== v) {
            cu.value = v;
            gl.uniform1i(location, v);
        }`,"vec2<i32>":`if (cv[0] !== v[0] || cv[1] !== v[1]) {
            cv[0] = v[0];
            cv[1] = v[1];
            gl.uniform2i(location, v[0], v[1]);
        }`,"vec3<i32>":`if (cv[0] !== v[0] || cv[1] !== v[1] || cv[2] !== v[2]) {
            cv[0] = v[0];
            cv[1] = v[1];
            cv[2] = v[2];
            gl.uniform3i(location, v[0], v[1], v[2]);
        }`,"vec4<i32>":`if (cv[0] !== v[0] || cv[1] !== v[1] || cv[2] !== v[2] || cv[3] !== v[3]) {
            cv[0] = v[0];
            cv[1] = v[1];
            cv[2] = v[2];
            cv[3] = v[3];
            gl.uniform4i(location, v[0], v[1], v[2], v[3]);
        }`,u32:`if (cv !== v) {
            cu.value = v;
            gl.uniform1ui(location, v);
        }`,"vec2<u32>":`if (cv[0] !== v[0] || cv[1] !== v[1]) {
            cv[0] = v[0];
            cv[1] = v[1];
            gl.uniform2ui(location, v[0], v[1]);
        }`,"vec3<u32>":`if (cv[0] !== v[0] || cv[1] !== v[1] || cv[2] !== v[2]) {
            cv[0] = v[0];
            cv[1] = v[1];
            cv[2] = v[2];
            gl.uniform3ui(location, v[0], v[1], v[2]);
        }`,"vec4<u32>":`if (cv[0] !== v[0] || cv[1] !== v[1] || cv[2] !== v[2] || cv[3] !== v[3]) {
            cv[0] = v[0];
            cv[1] = v[1];
            cv[2] = v[2];
            cv[3] = v[3];
            gl.uniform4ui(location, v[0], v[1], v[2], v[3]);
        }`,bool:`if (cv !== v) {
            cu.value = v;
            gl.uniform1i(location, v);
        }`,"vec2<bool>":`if (cv[0] !== v[0] || cv[1] !== v[1]) {
            cv[0] = v[0];
            cv[1] = v[1];
            gl.uniform2i(location, v[0], v[1]);
        }`,"vec3<bool>":`if (cv[0] !== v[0] || cv[1] !== v[1] || cv[2] !== v[2]) {
            cv[0] = v[0];
            cv[1] = v[1];
            cv[2] = v[2];
            gl.uniform3i(location, v[0], v[1], v[2]);
        }`,"vec4<bool>":`if (cv[0] !== v[0] || cv[1] !== v[1] || cv[2] !== v[2] || cv[3] !== v[3]) {
            cv[0] = v[0];
            cv[1] = v[1];
            cv[2] = v[2];
            cv[3] = v[3];
            gl.uniform4i(location, v[0], v[1], v[2], v[3]);
        }`,"mat2x2<f32>":`gl.uniformMatrix2fv(location, false, v);`,"mat3x3<f32>":`gl.uniformMatrix3fv(location, false, v);`,"mat4x4<f32>":`gl.uniformMatrix4fv(location, false, v);`},R={f32:`gl.uniform1fv(location, v);`,"vec2<f32>":`gl.uniform2fv(location, v);`,"vec3<f32>":`gl.uniform3fv(location, v);`,"vec4<f32>":`gl.uniform4fv(location, v);`,"mat2x2<f32>":`gl.uniformMatrix2fv(location, false, v);`,"mat3x3<f32>":`gl.uniformMatrix3fv(location, false, v);`,"mat4x4<f32>":`gl.uniformMatrix4fv(location, false, v);`,i32:`gl.uniform1iv(location, v);`,"vec2<i32>":`gl.uniform2iv(location, v);`,"vec3<i32>":`gl.uniform3iv(location, v);`,"vec4<i32>":`gl.uniform4iv(location, v);`,u32:`gl.uniform1iv(location, v);`,"vec2<u32>":`gl.uniform2iv(location, v);`,"vec3<u32>":`gl.uniform3iv(location, v);`,"vec4<u32>":`gl.uniform4iv(location, v);`,bool:`gl.uniform1iv(location, v);`,"vec2<bool>":`gl.uniform2iv(location, v);`,"vec3<bool>":`gl.uniform3iv(location, v);`,"vec4<bool>":`gl.uniform4iv(location, v);`};function z(e,t){let n=[`
        var v = null;
        var cv = null;
        var cu = null;
        var t = 0;
        var gl = renderer.gl;
        var name = null;
    `];for(let i in e.uniforms){if(!t[i]){e.uniforms[i]instanceof r?e.uniforms[i].ubo?n.push(`
                        renderer.shader.bindUniformBlock(uv.${i}, "${i}");
                    `):n.push(`
                        renderer.shader.updateUniformGroup(uv.${i});
                    `):e.uniforms[i]instanceof d&&n.push(`
                        renderer.shader.bindBufferResource(uv.${i}, "${i}");
                    `);continue}let a=e.uniformStructures[i],o=!1;for(let e=0;e<s.length;e++){let t=s[e];if(a.type===t.type&&t.test(a)){n.push(`name = "${i}";`,s[e].uniform),o=!0;break}}if(!o){let e=(a.size===1?L:R)[a.type].replace(`location`,`ud["${i}"].location`);n.push(`
            cu = ud["${i}"];
            cv = cu.value;
            v = uv["${i}"];
            ${e};`)}}return Function(`ud`,`uv`,`renderer`,`syncData`,n.join(`
`))}var B=class{constructor(e){this._cache={},this._uniformGroupSyncHash={},this._renderer=e,this.gl=null,this._cache={}}contextChange(e){this.gl=e}updateUniformGroup(e,t,n){let r=this._renderer.shader._getProgramData(t);e.isStatic&&e._dirtyId===r.uniformDirtyGroups[e.uid]||(r.uniformDirtyGroups[e.uid]=e._dirtyId,this._getUniformSyncFunction(e,t)(r.uniformData,e.uniforms,this._renderer,n))}_getUniformSyncFunction(e,t){return this._uniformGroupSyncHash[e._signature]?.[t._key]||this._createUniformSyncFunction(e,t)}_createUniformSyncFunction(e,t){let n=this._uniformGroupSyncHash[e._signature]||(this._uniformGroupSyncHash[e._signature]={}),r=this._getSignature(e,t._uniformData,`u`);return this._cache[r]||(this._cache[r]=this._generateUniformsSync(e,t._uniformData)),n[t._key]=this._cache[r],n[t._key]}_generateUniformsSync(e,t){return z(e,t)}_getSignature(e,t,n){let r=e.uniforms,i=[`${n}-`];for(let e in r)i.push(e),t[e]&&i.push(t[e].type);return i.join(`-`)}destroy(){this._renderer=null,this._cache=null}};B.extension={type:[t.WebGLSystem],name:`uniformGroup`};export{f as a,g as i,I as n,_ as r,B as t};