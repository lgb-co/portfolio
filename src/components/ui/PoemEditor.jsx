import { useState, useEffect } from 'react';
import { POEMS } from '../../config/poems';

const STORAGE_PREFIX = 'lgb-poem-slot-';

/**
 * PoemEditor — 诗词挂轴编辑器（DOM 覆盖层）
 * 点击走廊里的诗词挂轴时由 'open-poem-editor' 事件唤起，
 * 保存后广播 'poem-saved'，所有同槽位挂轴实时更新并写入 localStorage。
 */
export default function PoemEditor() {
    const [editing, setEditing] = useState(null); // { slot, poem }

    useEffect(() => {
        const open = (e) => {
            if (e.detail && e.detail.poem) {
                setEditing({ slot: e.detail.slot, poem: JSON.parse(JSON.stringify(e.detail.poem)) });
            }
        };
        window.addEventListener('open-poem-editor', open);
        return () => window.removeEventListener('open-poem-editor', open);
    }, []);

    if (!editing) return null;

    const { slot, poem } = editing;

    const update = (field, value) =>
        setEditing((cur) => ({ ...cur, poem: { ...cur.poem, [field]: value } }));

    const updateLine = (i, value) =>
        setEditing((cur) => {
            const lines = [...cur.poem.lines];
            lines[i] = value;
            return { ...cur, poem: { ...cur.poem, lines } };
        });

    const persistAndApply = (nextPoem) => {
        try {
            localStorage.setItem(STORAGE_PREFIX + slot, JSON.stringify(nextPoem));
        } catch (err) {
            /* 忽略存储失败（隐私模式等），本次会话内仍生效 */
        }
        window.dispatchEvent(new CustomEvent('poem-saved', { detail: { slot, poem: nextPoem } }));
    };

    const save = () => {
        const nextPoem = {
            title: poem.title.trim() || '无题',
            author: poem.author.trim() || '佚名',
            lines: (poem.lines.length ? poem.lines : ['']).map((l) => l.trim() || '　'),
        };
        persistAndApply(nextPoem);
        setEditing(null);
    };

    const shuffle = () => {
        const pick = POEMS[Math.floor(Math.random() * POEMS.length)];
        const nextPoem = { title: pick.title, author: pick.author, lines: [...pick.lines] };
        persistAndApply(nextPoem);
        setEditing({ slot, poem: nextPoem });
    };

    const styles = {
        backdrop: {
            position: 'fixed',
            inset: 0,
            zIndex: 1200,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            background: 'rgba(32, 30, 26, 0.45)',
        },
        card: {
            width: 'min(92vw, 420px)',
            maxHeight: '88vh',
            overflowY: 'auto',
            background: '#fbf9f2',
            border: '2px solid #4a3b2a',
            borderRadius: '6px',
            padding: '22px 26px',
            fontFamily: '"KaiTi", "STKaiti", "楷体", serif',
            color: '#2b2b2b',
            boxShadow: '0 18px 60px rgba(0,0,0,0.25)',
        },
        h3: { margin: '0 0 4px', fontSize: '24px', letterSpacing: '2px' },
        tip: { margin: '0 0 14px', fontSize: '13px', color: '#8a8272' },
        label: { display: 'block', fontSize: '15px', margin: '10px 0 4px' },
        input: {
            width: '100%',
            boxSizing: 'border-box',
            fontSize: '17px',
            padding: '7px 10px',
            border: '1px solid #b9ae95',
            borderRadius: '4px',
            background: '#fffdf6',
            fontFamily: 'inherit',
        },
        row: { display: 'flex', gap: '14px', alignItems: 'flex-end', margin: '14px 0 6px' },
        btnRow: { display: 'flex', gap: '10px', marginTop: '20px' },
        btn: {
            flex: 1,
            fontSize: '17px',
            padding: '10px 0',
            borderRadius: '4px',
            border: '1.5px solid #4a3b2a',
            background: '#f2eddd',
            cursor: 'pointer',
            fontFamily: 'inherit',
        },
        btnPrimary: {
            flex: 1.4,
            fontSize: '17px',
            padding: '10px 0',
            borderRadius: '4px',
            border: '1.5px solid #C3272B',
            background: '#C3272B',
            color: '#fbf9f2',
            cursor: 'pointer',
            fontFamily: 'inherit',
        },
    };

    return (
        <div style={styles.backdrop} onClick={() => setEditing(null)}>
            <div style={styles.card} onClick={(e) => e.stopPropagation()}>
                <h3 style={styles.h3}>修改诗词</h3>
                <p style={styles.tip}>点击挂轴即可修改；修改保存在本机浏览器，同一位置的挂轴会一起更新。</p>

                <label style={styles.label}>标题</label>
                <input style={styles.input} value={poem.title} maxLength={8}
                    onChange={(e) => update('title', e.target.value)} />

                {poem.lines.map((line, i) => (
                    <div key={i}>
                        <label style={styles.label}>第 {i + 1} 句</label>
                        <input style={styles.input} value={line} maxLength={12}
                            onChange={(e) => updateLine(i, e.target.value)} />
                    </div>
                ))}

                <label style={styles.label}>作者 / 落款</label>
                <input style={styles.input} value={poem.author} maxLength={8}
                    onChange={(e) => update('author', e.target.value)} />

                <div style={styles.btnRow}>
                    <button style={styles.btn} onClick={() => setEditing(null)}>取消</button>
                    <button style={styles.btn} onClick={shuffle}>换一首</button>
                    <button style={styles.btnPrimary} onClick={save}>保存</button>
                </div>
            </div>
        </div>
    );
}
