import Image from "next/image";
import {getArticles} from '@/lib/article';
import ArticleItemList from "@/component/ArticleList";


export default function Home() {
  const articles=getArticles();
  console.log(`The all articles array is: ${JSON.stringify(articles)}`);
  return (
   <section className="mx-auto w-11/12 md:w-1/2 mt-20 flex flex-col gap-16 mb-20">
    <header className="font-light text-6xl text-neutral-900 text-center">
              <h1>Minimal Blog</h1>
    </header>
        <section className="mx-auto w-11/12 md:w-1/2 mt-20 flex flex-col gap-16 mb-20">
          {articles !== null &&
          Object.keys(articles).map((article) => (
            <ArticleItemList
              category={article}
              articles={articles[article]}
              key={article}
            />
          ))}
        </section>
   </section>
  );
}
