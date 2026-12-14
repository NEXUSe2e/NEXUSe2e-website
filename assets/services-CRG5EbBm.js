import{At as e,Bt as t,Ft as n,It as r,Ut as i,Xt as a,a as o,jt as s,o as c}from"./index-szXo3eFy.js";import{t as l}from"./NEXUSe2eImage-B-135Uo4.js";import{t as u}from"./marked.esm-DTItk6pF.js";var d=`/assets/new_service1-B6sXW8-l.png`,f=`/assets/new_service2-BA18WOAu.png`,p=[`innerHTML`],m=[`innerHTML`],h=[`innerHTML`],g=r({__name:`index`,setup(r){let g=u(`
# Services
---
All services are grouped into one of the following types:
- Inflow
- Outflow
- Support
After selecting the type (#1), the component selection (#2) is updated. The selected component is also removed as soon as the type is changed.
`),_=u(`
Depending on the type, the pipeline selection at the bottom gets visible or not. All inflow and outflow services have multiple pipelines available to work with. The Support Services are only referenced by other services and have no pipelines.
As soon as you pick a component, the parameter options for the selected component are shown. While every component defines their own required parameters, all services require at least the name. As soon as the service is saved, its shown in the overview list.
`),v=u(`
The Overview list shows all services which can be enabled or disabled at any time. When clicking on one service (#1), the common list view right side drawer will appear and shown the service configuration. For manual runs, the service can be triggered by clicking the play button (#2). The action bar in the drawer also contains a edit button (#3) and a close button (#4).
`);return(r,u)=>(t(),s(o,null,{default:i(()=>[n(c,{cols:`12`},{default:i(()=>[e(`div`,{innerHTML:a(g)},null,8,p),n(l,{src:d}),e(`div`,{innerHTML:a(_)},null,8,m),n(l,{src:f}),e(`div`,{innerHTML:a(v)},null,8,h)]),_:1})]),_:1}))}});export{g as default};