interface FourIsToThreeProps {
  src?: string;
  title?: string;
}

export default function FourIsToThree({
  src = "",
  title = "Video",
}: FourIsToThreeProps) {
  if (!src) return null;
  return (
    <div className="aspect-4/3 overflow-hidden rounded-lg">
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
