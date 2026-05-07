import React, { useState, useEffect } from "react";
import { db } from "./firebase";
// 💡 수정 및 삭제를 위한 doc, updateDoc, deleteDoc 추가 import
import { 
  collection, 
  addDoc, 
  query, 
  orderBy, 
  onSnapshot, 
  serverTimestamp,
  doc,
  updateDoc,
  deleteDoc
} from "firebase/firestore";

function App() {
  const [text, setText] = useState("");
  const [messages, setMessages] = useState([]);

  // [실시간 읽기 로직]
  useEffect(() => {
    const q = query(collection(db, "guestbook"), orderBy("createdAt", "desc"));

    const unsubscribe = onSnapshot(q, (querySnapshot) => {
      const data = querySnapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      setMessages(data);
    });

    return () => unsubscribe();
  }, []);

  // [데이터 쓰기 로직]
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (text.trim() === "") return;

    try {
      await addDoc(collection(db, "guestbook"), {
        content: text,
        createdAt: serverTimestamp(),
      });
      setText(""); 
    } catch (error) {
      console.error("데이터 저장 실패:", error);
    }
  };

  // 💡 [추가 기능] 데이터 수정 로직
  const handleUpdate = async (id, currentText) => {
    const newText = window.prompt("수정할 내용을 입력해주세요:", currentText);
    // 사용자가 취소를 누르지 않았고, 내용이 비어있지 않은 경우에만 업데이트
    if (newText !== null && newText.trim() !== "") {
      try {
        const docRef = doc(db, "guestbook", id);
        await updateDoc(docRef, {
          content: newText
        });
      } catch (error) {
        console.error("데이터 수정 실패:", error);
      }
    }
  };

  // 💡 [추가 기능] 데이터 삭제 로직
  const handleDelete = async (id) => {
    if (window.confirm("정말 이 방명록을 삭제하시겠습니까?")) {
      try {
        const docRef = doc(db, "guestbook", id);
        await deleteDoc(docRef);
      } catch (error) {
        console.error("데이터 삭제 실패:", error);
      }
    }
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>한 줄 방명록</h1>
      <form onSubmit={handleSubmit} style={styles.form}>
        <input 
          style={styles.input}
          value={text} 
          onChange={(e) => setText(e.target.value)} 
          placeholder="따뜻한 한마디를 남겨주세요"
        />
        <button type="submit" style={styles.button}>등록</button>
      </form>

      <ul style={styles.list}>
        {messages.map((msg) => (
          <li key={msg.id} style={styles.listItem}>
            <div style={styles.contentWrapper}>
              <span style={styles.messageText}>{msg.content}</span>
              <small style={styles.date}>
                {msg.createdAt?.toDate().toLocaleString()}
              </small>
            </div>
            
            {/* 💡 수정/삭제 버튼 UI 추가 */}
            <div style={styles.buttonGroup}>
              <button 
                onClick={() => handleUpdate(msg.id, msg.content)} 
                style={styles.editButton}
              >
                수정
              </button>
              <button 
                onClick={() => handleDelete(msg.id)} 
                style={styles.deleteButton}
              >
                삭제
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

// 첨부된 두 번째 이미지에 맞춘 CSS 스타일 추가
const styles = {
  container: { padding: "40px 20px", maxWidth: "600px", margin: "0 auto", fontFamily: "'Pretendard', sans-serif" },
  title: { textAlign: "center", marginBottom: "30px", color: "#2c3e50" },
  form: { display: "flex", gap: "10px", marginBottom: "30px" },
  input: { flex: 1, padding: "12px", borderRadius: "8px", border: "1px solid #ddd", fontSize: "1rem" },
  button: { padding: "12px 24px", backgroundColor: "#0088cc", color: "white", border: "none", borderRadius: "8px", cursor: "pointer", fontWeight: "bold" },
  list: { listStyle: "none", padding: 0 },
  listItem: { 
    padding: "15px 20px", 
    backgroundColor: "white",
    border: "1px solid #eee",
    marginBottom: "12px",
    borderRadius: "12px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    boxShadow: "0 2px 4px rgba(0,0,0,0.05)"
  },
  contentWrapper: { display: "flex", flexDirection: "column", gap: "8px" },
  messageText: { fontSize: "1.1rem", color: "#333", fontWeight: "500" },
  date: { color: "#95a5a6", fontSize: "0.8rem" },
  buttonGroup: { display: "flex", gap: "8px" },
  editButton: { padding: "6px 12px", backgroundColor: "#f3b33e", color: "white", border: "none", borderRadius: "4px", cursor: "pointer", fontSize: "0.9rem", fontWeight: "bold" },
  deleteButton: { padding: "6px 12px", backgroundColor: "#ee3e38", color: "white", border: "none", borderRadius: "4px", cursor: "pointer", fontSize: "0.9rem", fontWeight: "bold" }
};

export default App;