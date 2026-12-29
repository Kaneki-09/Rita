import React, { useEffect, useState } from "react";
import { auth } from "../config/firebase-config";
import { useNavigate } from "react-router-dom";
import { createPost } from '../services/posts';
import PageHeader from '../components/PageHeader';

const NewPosts = () => {
    const [title, setTitle] = useState("");
    const [content, setContent] = useState("");
    const [prices, setPrices] = useState("");
    const [imageFile, setImageFile] = useState(null);
    const [imagePreview, setImagePreview] = useState(null);
    const [time, setTime] = useState('');
    const [place, setPlace] = useState('');
    const [dates, setDates] = useState([]);
    const [dateInput, setDateInput] = useState('');
    const [detail, setDetail] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const navigate = useNavigate();


    useEffect(() => {
        return () => {
            if (imagePreview) {
                URL.revokeObjectURL(imagePreview);
            }
        };
    }, [imagePreview]);

    const handleFileChange = (e) => {
        const file = e.target.files && e.target.files[0];

        if (file) {
            const allowed = ["image/png", "image/jpeg", "image/jpg"];
            const maxSize = 5 * 1024 * 1024;
            if (!allowed.includes(file.type)) {
                setError("PNG/JPEG 形式の画像を選択してください。");
                setImageFile(null);
                setImagePreview(null);
                return;
            }
            if (file.size > maxSize) {
                setError("画像は5MB以下にしてください。");
                setImageFile(null);
                setImagePreview(null);
                return;
            }
            setError(null);
            setImageFile(file);
            setImagePreview(URL.createObjectURL(file));
        } else {
            setImageFile(null);
            setImagePreview(null);
        }
    };

    const handleAddDate = () => {
        if (!dateInput) return;
        if (dates.includes(dateInput)) {
            setError("同じ日付は既に追加されています。");
            return;
        }
        setDates(prev => [...prev, dateInput]);
        setDateInput('');
        setError(null);
    }

    const handleRemoveDate = (idx) => {
        setDates(prev => prev.filter((_, i) => i !== idx));
    };

    const onSubmit = async (e) => {
        e.preventDefault();
        setError(null);

        if (!auth.currentUser) {
            setError("ログインが必要です。");
            return;
        }

        const priceNumber = parseInt(prices, 10);
        if (isNaN(priceNumber)) {
            setError("価格は数値で入力してください。");
            return;
        }

        const min = time === '' ? null : parseInt(time, 10);
        if (time !== '' && (isNaN(min) || min < 0)) {
            setError("時間 (分) は0以上の整数で入力してください。");
            return;
        }

        setLoading(true);
        try {
            await createPost(
                { type: title, content, price: priceNumber, imageFile, time: min, place, dates, detail },
                auth.currentUser
            )
            navigate('/allPosts');
        } catch (err) {
            console.error(err);
            setError("投稿できませんでした。もう一度お試しください。");
        } finally {
            setLoading(false);
        }
    };
    return (
        <>
            <PageHeader title="依頼を作成する" />
            <div className="newPost">

                <main>
                    <div className="post-form">
                        <form onSubmit={onSubmit}>
                            <label htmlFor="post-image">画像</label>
                            <br />
                        <input
                            type="file"
                            id="post-image"
                            name="post-image"
                            accept="image/png, image/jpeg, image/jpg"
                            onChange={handleFileChange}
                        />
                        {imagePreview && <img src={imagePreview} alt="Preview" />}
                            {error && <div className="error">{error}</div>}
                            <br />
                            {/* タイトルを選択式に変更 */}
                            <select
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            required
                            >
                            <option value="">タイトルを選択してください</option>
                            <option value="お手伝い">お手伝いを依頼する</option>
                            <option value="スキルを提供する">スキルを提供する</option>
                            <option value="物・スペースを貸し出す">物・スペースを貸し出す</option>
                            <option value="仮">仮</option>
                            </select>
                            <br />
                            <textarea
                            type="text"
                            value={content}
                            placeholder="内容"
                                onChange={(e) => setContent(e.target.value)}
                                required
                            />
                            <br />
                            <label htmlFor="time">時間</label> <br />
                                <input
                                    id="time"
                                    type="number"
                                    value={time}
                                    onChange={(e) => setTime(e.target.value)}
                                    min="0"
                                    step="1"
                                    placeholder="例: 30分"
                                    required
                                /> <span>分~</span> <br />
                            <label htmlFor="place">住所</label>
                            <br />
                                <input
                                    id="place"
                                    type="text"
                                    value={place}
                                    onChange={(e) => setPlace(e.target.value)}
                                    required
                            />
                            <br />
                            <small>※応募詳細には町までの表示となります。確定後パートナーのみに公開されます。</small>
                            <br />
                            <label htmlFor="price">報酬</label>
                            <br />
                                <input
                                    id="price"
                                    type="number"
                                    value={prices}
                                    placeholder=""
                                    onChange={(e) => setPrices(e.target.value)}
                                    step="1"
                                    min="0"
                            /> / (時間)分
                            <br />
                            <small>金額を入力してください</small>
                            <br />
                            <div className="dates-group">
                                <label htmlFor="dateInput">日程（複数選択可）</label>
                                <br />
                                <div style={{display:'flex', gap:8, alignItems:'center'}}>
                                    <input
                                        id="dateInput"
                                            type="date"
                                            value={dateInput}
                                            onChange={(e) => setDateInput(e.target.value)}
                                    />
                                    <button type="button" onClick={handleAddDate}>追加</button>
                                </div>
                            {dates.length > 0 && (
                                <ul>
                                    {dates.map((d, idx) => (
                                        <li key={idx}>
                                            {d} <button type="button" onClick={() => handleRemoveDate(idx)}>削除</button>
                                        </li>
                                    ))}
                                </ul>
                            )}
                            </div>
                            <br />
                            <label htmlFor="detail">詳細</label>
                            <br />
                            <textarea name="detail" id="detail" value={detail} onChange={(e) => setDetail(e.target.value)}></textarea>
                            <br />
                            <small>例）軍手の貸し出し可能です。</small>
                            <br />
                            <button type="submit" className="request-btn" disabled={loading}>
                                {loading ? "依頼中..." : "依頼する"}
                            </button>
                        </form>
                    </div>
                </main>
            </div>
            </>
        );
}

export default NewPosts;