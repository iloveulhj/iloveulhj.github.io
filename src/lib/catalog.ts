import { getCollection } from 'astro:content';
export const sections = [
  {slug:'articles', name:'Articles', desc:'모든 글을 검색하고 주제별로 살펴보세요.'},
  {slug:'knowledge', name:'Knowledge Base', desc:'반복해서 참고할 설계 원리와 기술 노트.'},
  {slug:'radar', name:'Engineering Radar', desc:'기술 선택의 근거와 도입 단계.'},
  {slug:'lab', name:'Engineering Lab', desc:'가설과 측정 결과를 함께 기록하는 실험실.'},
  {slug:'journey', name:'Engineering Journey', desc:'시간순으로 돌아보는 엔지니어링 경험과 설계 결정.'},
];
export async function articles() {
  return (await getCollection('articles')).sort((a,b)=>b.data.date.valueOf()-a.data.date.valueOf());
}
