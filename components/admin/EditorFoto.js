"use client";
// EDITOR DE FOTO (abre por cima da tela do painel)
// Mostra a moldura no formato certo de onde a foto vai aparecer. A pessoa arrasta a foto,
// aproxima (barra de zoom, pinça no celular ou rodinha do mouse) e escolhe:
//  - "Cortar e usar": usa só o que está dentro da moldura;
//  - "Usar foto inteira": nada é cortado; a sobra da moldura é preenchida com a própria foto desfocada.
import { useEffect, useState } from "react";
import Cropper from "react-easy-crop";

const LADO_MAXIMO = 1920;

// Formatos para escolher quando a moldura é livre (fotos de dentro da notícia)
const FORMATOS = [
  ["Original", null],
  ["Deitada", 3 / 2],
  ["Quadrada", 1],
  ["Em pé", 4 / 5],
];

function carregar(src) {
  return new Promise((ok, erro) => {
    const img = new Image();
    img.crossOrigin = "anonymous"; // permite editar fotos que já estão no armazenamento
    img.onload = () => ok(img);
    img.onerror = () => erro(new Error("Não consegui abrir a foto."));
    img.src = src;
  });
}

const paraBlob = (tela) => new Promise((ok) => tela.toBlob(ok, "image/webp", 0.9));

// Tamanho final respeitando o lado máximo
function medida(largura, altura) {
  const escala = Math.min(1, LADO_MAXIMO / Math.max(largura, altura));
  return [Math.round(largura * escala), Math.round(altura * escala)];
}

async function recortar(img, area) {
  const [w, h] = medida(area.width, area.height);
  const tela = Object.assign(document.createElement("canvas"), { width: w, height: h });
  tela.getContext("2d").drawImage(img, area.x, area.y, area.width, area.height, 0, 0, w, h);
  return paraBlob(tela);
}

async function fotoInteira(img, aspecto) {
  const nat = img.naturalWidth / img.naturalHeight;
  const alvo = aspecto ?? nat;
  // moldura do tamanho que cabe a foto inteira dentro
  let [w, h] = alvo >= nat ? [img.naturalHeight * alvo, img.naturalHeight] : [img.naturalWidth, img.naturalWidth / alvo];
  [w, h] = medida(w, h);
  const tela = Object.assign(document.createElement("canvas"), { width: w, height: h });
  const ctx = tela.getContext("2d");
  // fundo: a própria foto, ampliada e desfocada
  const cobre = Math.max(w / img.naturalWidth, h / img.naturalHeight);
  ctx.filter = "blur(28px) brightness(0.85)";
  ctx.drawImage(img, (w - img.naturalWidth * cobre) / 2, (h - img.naturalHeight * cobre) / 2, img.naturalWidth * cobre, img.naturalHeight * cobre);
  ctx.filter = "none";
  // por cima: a foto inteira, sem corte
  const cabe = Math.min(w / img.naturalWidth, h / img.naturalHeight);
  const fw = img.naturalWidth * cabe;
  const fh = img.naturalHeight * cabe;
  ctx.drawImage(img, (w - fw) / 2, (h - fh) / 2, fw, fh);
  return paraBlob(tela);
}

export default function EditorFoto({ src, aspecto = null, redondo = false, titulo = "Ajustar foto", onPronto, onCancelar }) {
  const livre = aspecto === null;
  const [img, setImg] = useState(null);
  const [erro, setErro] = useState("");
  const [formato, setFormato] = useState(aspecto);
  const [crop, setCrop] = useState({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1);
  const [area, setArea] = useState(null);
  const [salvando, setSalvando] = useState(false);

  useEffect(() => {
    carregar(src).then(setImg).catch((e) => setErro(e.message));
  }, [src]);

  // Esc fecha; a página de trás não rola enquanto o editor está aberto
  useEffect(() => {
    const tecla = (e) => e.key === "Escape" && onCancelar();
    document.addEventListener("keydown", tecla);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", tecla);
      document.body.style.overflow = "";
    };
  }, [onCancelar]);

  const natural = img ? img.naturalWidth / img.naturalHeight : 1;
  const proporcao = formato ?? natural;

  async function terminar(modo) {
    if (!img) return;
    setSalvando(true);
    try {
      const blob = modo === "inteira" ? await fotoInteira(img, formato) : await recortar(img, area);
      await onPronto(blob);
    } catch (e) {
      setErro(`Não deu certo: ${e.message}`);
      setSalvando(false);
    }
  }

  return (
    <div className="editor-foto-fundo" role="dialog" aria-modal="true" aria-label={titulo}>
      <div className="editor-foto">
        <div className="editor-foto-topo">
          <strong>{titulo}</strong>
          <button type="button" className="botao-icone" onClick={onCancelar} aria-label="Fechar sem salvar">
            ✕
          </button>
        </div>

        <div className="editor-foto-area">
          {img ? (
            <Cropper
              image={src}
              crop={crop}
              zoom={zoom}
              minZoom={1}
              maxZoom={5}
              aspect={proporcao}
              cropShape={redondo ? "round" : "rect"}
              showGrid={!redondo}
              onCropChange={setCrop}
              onZoomChange={setZoom}
              onCropComplete={(_, pixels) => setArea(pixels)}
            />
          ) : (
            <p className="editor-foto-carregando">{erro || "Abrindo a foto…"}</p>
          )}
        </div>

        <div className="editor-foto-controles">
          <p className="editor-foto-dica">
            Arraste a foto para posicionar. Use a barra (ou dois dedos) para aproximar.
          </p>
          <label className="editor-foto-zoom">
            <span>Zoom</span>
            <input type="range" min={1} max={5} step={0.01} value={zoom} onChange={(e) => setZoom(Number(e.target.value))} />
          </label>

          {livre && (
            <div className="editor-foto-formatos" role="group" aria-label="Formato da foto">
              {FORMATOS.map(([nome, valor]) => (
                <button
                  type="button"
                  key={nome}
                  className={formato === valor ? "ativo" : ""}
                  onClick={() => {
                    setFormato(valor);
                    setZoom(1);
                    setCrop({ x: 0, y: 0 });
                  }}
                >
                  {nome}
                </button>
              ))}
            </div>
          )}

          {erro && img && <p className="erro">{erro}</p>}

          <div className="editor-foto-botoes">
            <button type="button" className="botao" disabled={!img || !area || salvando} onClick={() => terminar("recorte")}>
              {salvando ? "Salvando…" : "Cortar e usar"}
            </button>
            {!redondo && (
              <button type="button" className="botao botao-claro" disabled={!img || salvando} onClick={() => terminar("inteira")}>
                Usar foto inteira
              </button>
            )}
            <button type="button" className="botao-link" onClick={onCancelar} disabled={salvando}>
              Cancelar
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
