import React from 'react';
import { useNavigate } from 'react-router-dom';

// Back button + title used at the top of every inner page.
// `to` = where "back" goes; without it we go to the previous page.
export default function PageHeader({ title, to }) {
    const navigate = useNavigate();

    return (
        <header className="page-header">
            <button
                type="button"
                className="return-btn"
                aria-label="戻る"
                onClick={() => (to ? navigate(to) : navigate(-1))}
            >
                ＜
            </button>
            <h1>{title}</h1>
        </header>
    );
}
