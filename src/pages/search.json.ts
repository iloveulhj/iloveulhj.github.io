import { articles } from '../lib/catalog';
export async function GET(){
 const posts=await articles();
 return Response.json(Object.fromEntries(posts.map(p=>[p.id,[p.data.title,p.data.description,p.data.category,...p.data.tags,p.body].join(' ').toLowerCase()])));
}
