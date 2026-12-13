// FB #125 Trump-Putin prisoners test in Segment Zero style: war room set.
import * as L from './core/layout.js';
import { spline, place, seg, ss, focusTrack, focus } from './core/cam.js';
import * as R6 from './cast/figure.js';
import * as A from './cast/acting.js';
import { CAST, exOf } from './cast/costumes.js';
export async function build(ctx){
  const room = await (await import('./sets/war_room.js')).build(ctx,{stampText:'CEASEFIRE'});
  ctx.setState('war_room',true); room.fitShadow();
  const off1 = R6.make(ctx, CAST.captain);
  const off2 = R6.make(ctx, CAST.guard);
  const vis = R6.make(ctx, CAST.tycoon);
  const E=(def,name,t,seed)=>R6.expr({...exOf(def,name,R6.EX),blink:R6.blink(t,seed)});
  const K=t=>room.cams[t];
  const P=(t,c)=>[t,c[0],c[1],c[2],c[3],c[4],c[5],c[6]];
  const cam=spline([
    P(0,K('mapWhole')),P(9,K('mapTop')),P(18,K('officers')),P(26,K('visitor')),P(34,K('mapSE')),P(L.DUR,K('officers')),
  ],true);
  const camAt=t=>cam(t);
  const mc=room.spots.model.center;
  const FT=focusTrack([[0,[mc.x,1.1,mc.z]]]);
  return {dur:L.DUR,camAt,cuts:[],noDof:[],mbMin:()=>2,
    update(ts,tc){
      place(ctx,camAt(ts)); room.update(ts);
      const calm=ss(seg(tc,L.TL_(7),L.TL_(8)));
      room.set({night:1-calm,calm,sketch:1,stamp:ss(seg(tc,L.TL_(7)+0.5,L.TL_(7)+1.5))});
      const o=room.spots.officers, v=room.spots.visitor;
      let H=R6.stand(off1.G,[o[0].x,0,o[0].z],0.4,tc,{seed:3});
      H=A.over(H,A.armsUp(ss(seg(tc,L.TL_(8),L.TL_(8)+0.4))*0.7));
      off1.draw({...H,E:E(CAST.captain,tc>L.TL_(8)?'surprise':'smile',tc,3),lookAt:[mc.x,1.2,mc.z]},{t:tc});
      let G=R6.stand(off2.G,[o[2].x,0,o[2].z],-0.4,tc,{seed:6});
      off2.draw({...G,E:E(CAST.guard,'smile',tc,6),lookAt:[mc.x,1.2,mc.z]},{t:tc});
      let B=R6.stand(vis.G,[v.x,0,v.z],Math.PI+0.5,tc,{seed:9});
      B=A.over(B,A.hips({}));
      vis.draw({...B,E:E(CAST.tycoon,'grin',tc,9),lookAt:[mc.x,1.2,mc.z]},{t:tc});
      focus(ctx,FT,tc,camAt(tc));
    }};
}
