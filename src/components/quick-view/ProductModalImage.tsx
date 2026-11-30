import parkaImage from "../../images/gore-shell-parka-01.png";

export default function ProductModalImage() {
	return (
		<div className="relative w-full h-52 bg-zinc-950 rounded-2xl overflow-hidden border border-zinc-800/80 group">
			<img
				id="modal-img"
				src={parkaImage.src}
				width={parkaImage.width}
				height={parkaImage.height}
				alt="Detalle de Parka"
				className="w-full h-full object-cover object-top transition-opacity duration-300"
			/>
			<div className="absolute bottom-2 left-2 px-2 py-0.5 rounded bg-zinc-950/80 text-[10px] font-mono text-lime-400 uppercase tracking-wider border border-zinc-800">
				Vista Previa Activa
			</div>
		</div>
	);
}
