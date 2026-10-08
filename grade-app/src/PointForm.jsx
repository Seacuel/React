function PointForm({
  users,
  selectedId,
  setSelectedId,
  pointType,
  setPointType,
  amount,
  setAmount,
  message,
  handlePointUpdate,
}) {
  return (
    <section className="point-control">
      <h2>포인트 지급·차감</h2>
      <div className="point-form">
        <label htmlFor="selected-user">사용자 선택</label>
        <select
          id="selected-user"
          value={selectedId}
          onChange={(e) => setSelectedId(e.target.value)}
        >
          {users.map((user) => (
            <option key={user.id} value={user.id}>
              {user.name}
            </option>
          ))}
        </select>
      </div>
      <div className="point-form">
        <label htmlFor="point-type">처리 유형</label>
        <select
          id="point-type"
          value={pointType}
          onChange={(e) => setPointType(e.target.value)}
        >
          <option value="add">포인트 적립</option>
          <option value="subtract">포인트 차감</option>
        </select>
      </div>
      <div className="point-form">
        <label htmlFor="point-amount">포인트</label>
        <input
          id="point-amount"
          type="number"
          min="1"
          step="1"
          placeholder="포인트 입력"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />
      </div>
      <button className="apply-button" onClick={handlePointUpdate}>
        포인트 반영
      </button>
      {message && <p className="result-message">{message}</p>}
    </section>
  );
}

export default PointForm;
