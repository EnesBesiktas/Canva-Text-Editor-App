import React, { useMemo, useState } from "react";
import { Button, Rows, Text } from "@canva/app-ui-kit";
import { FormattedMessage, useIntl } from "react-intl";
import * as styles from "styles/components.css";
import { useAddElement } from "utils/use_add_element";

type Align = "left" | "center" | "right";
type TextAlign = "start" | "center" | "end" | "justify";

const alignToTextAlign = (align: Align): TextAlign => {
  switch (align) {
    case "left":
      return "start";
    case "right":
      return "end";
    case "center":
      return "center";
    default:
      return "start";
  }
};

export const App = () => {
  const addElement = useAddElement();
  const intl = useIntl();

  // === UI state ===
  const [content, setContent] = useState("Hello world!");
  const [fontSize, setFontSize] = useState<number>(64);
  const [color, setColor] = useState<string>("#111827"); // slate-900
  const [bold, setBold] = useState<boolean>(true);
  const [italic, setItalic] = useState<boolean>(false);
  const [align, setAlign] = useState<Align>("left");
  const [busy, setBusy] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const weight = bold ? "bold" : "normal";
  const style = italic ? "italic" : "normal";

  const previewStyle = useMemo<React.CSSProperties>(
    () => ({
      fontSize,
      color,
      fontWeight: weight as any,
      fontStyle: style as any,
      textAlign: align,
      lineHeight: 1.15,
      padding: 12,
      border: "1px solid rgba(0,0,0,0.08)",
      borderRadius: 12,
      background: "#fff",
    }),
    [fontSize, color, weight, style, align]
  );

  const addText = async (text: string) => {
    setBusy(true);
    setError(null);
    try {
      await addElement({
        type: "text",
        children: [text],
        fontSize,
        color,
        fontWeight: weight,
        fontStyle: style,
        textAlign: alignToTextAlign(align),
      });
    } catch (e: any) {
      setError(e?.message ?? "Bir şeyler ters gitti.");
    } finally {
      setBusy(false);
    }
  };

  // Hızlı şablonlar
  const templates = [
    {
      label: "CTA • Shop Now",
      text: "Shop Now →",
      style: { size: 96, weight: true, align: "center" as Align },
    },
    {
      label: "Başlık • Büyük",
      text: "Yeni Koleksiyon",
      style: { size: 88, weight: true, align: "left" as Align },
    },
    {
      label: "Not • Küçük",
      text: "Not: Görseller taslaktır.",
      style: { size: 36, weight: false, align: "left" as Align },
    },
  ];

  const onAddPreview = () => addText(content);
  const onAddToday = () =>
    addText(
      intl.formatMessage(
        {
          defaultMessage: "Today is {date}",
          description: "Inserts current date text",
        },
        { date: new Date().toLocaleDateString() }
      )
    );

  return (
    <div className={styles.scrollContainer}>
      <Rows spacing="2u">
        <Text>
          <FormattedMessage
            defaultMessage="
              Edit <code>src/app.tsx</code> and reopen the app to preview your changes.
            "
            description="
              Instructions for how to make changes to the app. Do not translate
              <code>src/app.tsx</code>.
            "
            values={{
              code: (chunks) => <code>{chunks}</code>,
            }}
          />
        </Text>

        {/* İçerik girişi */}
        <div style={{ display: "grid", gap: 8 }}>
          <label style={{ fontSize: 12, opacity: 0.8 }}>
            {intl.formatMessage({
              defaultMessage: "Text content",
              description: "Label for custom text content",
            })}
          </label>
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            rows={3}
            placeholder={intl.formatMessage({
              defaultMessage: "Write something amazing…",
              description: "Textarea placeholder",
            })}
            style={{
              resize: "vertical",
              padding: 10,
              borderRadius: 10,
              border: "1px solid rgba(0,0,0,0.08)",
              outline: "none",
            }}
          />
        </div>

        {/* Stil kontrolü */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 12,
            alignItems: "end",
          }}
        >
          <div style={{ display: "grid", gap: 6 }}>
            <label style={{ fontSize: 12, opacity: 0.8 }}>Font size</label>
            <input
              type="number"
              min={8}
              max={300}
              value={fontSize}
              onChange={(e) => setFontSize(Number(e.target.value || 64))}
              style={{
                padding: 8,
                border: "1px solid rgba(0,0,0,0.08)",
                borderRadius: 10,
              }}
            />
          </div>

          <div style={{ display: "grid", gap: 6 }}>
            <label style={{ fontSize: 12, opacity: 0.8 }}>Color</label>
            <input
              type="color"
              value={color}
              onChange={(e) => setColor(e.target.value)}
              style={{
                height: 40,
                border: "1px solid rgba(0,0,0,0.08)",
                borderRadius: 10,
              }}
            />
          </div>

          <div style={{ display: "flex", gap: 8 }}>
            <Button
              onClick={() => setBold((b) => !b)}
              variant={bold ? "primary" : "secondary"}
            >
              B
            </Button>
            <Button
              onClick={() => setItalic((i) => !i)}
              variant={italic ? "primary" : "secondary"}
            >
              i
            </Button>
          </div>

          <div style={{ display: "flex", gap: 8 }}>
            <Button
              onClick={() => setAlign("left")}
              variant={align === "left" ? "primary" : "secondary"}
            >
              ⬅︎
            </Button>
            <Button
              onClick={() => setAlign("center")}
              variant={align === "center" ? "primary" : "secondary"}
            >
              ⬍
            </Button>
            <Button
              onClick={() => setAlign("right")}
              variant={align === "right" ? "primary" : "secondary"}
            >
              ➡︎
            </Button>
          </div>
        </div>

        {/* Canlı önizleme */}
        <div>
          <label style={{ fontSize: 12, opacity: 0.8, display: "block", marginBottom: 6 }}>
            Preview
          </label>
          <div style={previewStyle}>{content}</div>
        </div>

        {/* Aksiyonlar */}
        <div style={{ display: "grid", gap: 8 }}>
          <Button variant="primary" onClick={onAddPreview} stretch disabled={busy}>
            {busy
              ? intl.formatMessage({
                  defaultMessage: "Adding…",
                  description: "Busy adding element",
                })
              : intl.formatMessage({
                  defaultMessage: "Add to design",
                  description: "Add custom text to design",
                })}
          </Button>
          <Button variant="secondary" onClick={onAddToday} stretch disabled={busy}>
            {intl.formatMessage({
              defaultMessage: "Insert today’s date",
              description: "Quick insert of today's date",
            })}
          </Button>
        </div>

        {/* Hızlı şablonlar */}
        <div style={{ display: "grid", gap: 8 }}>
          <div style={{ fontWeight: 'bold' }}>Quick templates</div>
          <div style={{ display: "grid", gap: 8, gridTemplateColumns: "1fr 1fr 1fr" }}>
            {templates.map((t) => (
              <Button
                key={t.label}
                variant="tertiary"
                onClick={() => {
                  setFontSize(t.style.size);
                  setBold(t.style.weight);
                  setAlign(t.style.align);
                  setContent(t.text);
                }}
              >
                {t.label}
              </Button>
            ))}
          </div>
        </div>

        {/* Hata mesajı */}
        {error && (
          <div
            style={{
              padding: 12,
              borderRadius: 10,
              background: "rgba(239,68,68,0.08)",
              color: "#991b1b",
              border: "1px solid rgba(239,68,68,0.35)",
            }}
          >
            {error}
          </div>
        )}
      </Rows>
    </div>
  );
};
