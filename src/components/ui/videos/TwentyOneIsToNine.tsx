interface TwentyOneIsToNineProps {
  src?: string;
  title?: string;
}

export default function TwentyOneIsToNine({
  src = "",
  title = "Video",
}: TwentyOneIsToNineProps) {
  if (!src) return null;
  return (
    <div className="aspect-21/9 overflow-hidden rounded-lg">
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
