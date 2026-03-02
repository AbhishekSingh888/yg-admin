interface SixteenIsToNineProps {
  src?: string;
  title?: string;
}

export default function SixteenIsToNine({
  src = "",
  title = "Video",
}: SixteenIsToNineProps) {
  if (!src) return null;
  return (
    <div className="aspect-video overflow-hidden rounded-lg">
      <iframe
        src={src}
        title={title}
        frameBorder="0"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
        className="w-full h-full"
      />
    </div>
  );
}
