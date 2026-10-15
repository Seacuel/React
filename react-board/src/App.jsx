import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    async function fetchPosts() {
      try {
        const response = await fetch(
          "https://jsonplaceholder.typicode.com/posts",
          { signal: controller.signal },
        );

        if (!response.ok) {
          throw new Error("게시글을 불러오지 못했습니다.");
        }

        const data = await response.json();
        setPosts(data);
      } catch (err) {
        if (err.name !== "AbortError") {
          setError("게시글 데이터를 가져오는 중 오류가 발생했습니다.");
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    fetchPosts();

    return () => controller.abort();
  }, []);

  if (loading) {
    return (
      <main className="page">
        <p>불러오는 중...</p>
      </main>
    );
  }

  if (error) {
    return (
      <main className="page">
        <p role="alert">{error}</p>
      </main>
    );
  }

  const filteredPosts = posts.filter((post) =>
    post.title.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <main className="page">
      <h1>React 게시판</h1>

      <div className="search-area">
        <input
          type="text"
          placeholder="게시글 제목 검색"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <p className="search-count">검색 결과 : {filteredPosts.length}개</p>

      {filteredPosts.map((post) => (
        <article
          className={search !== "" ? "post-card post-card-search" : "post-card"}
          key={post.id}
        >
          <span className="post-number">게시글 #{post.id}</span>

          <h2>{post.title}</h2>
          <p>{post.body}</p>
        </article>
      ))}

      {filteredPosts.length === 0 && (
        <p className="no-result">검색 결과가 없습니다.</p>
      )}
    </main>
  );
}

export default App;
