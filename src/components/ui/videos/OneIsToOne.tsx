interface OneIsToOneProps {
  src?: string;
  title?: string;
}

export default function OneIsToOne({
  src = "",
  title = "Video",
}: OneIsToOneProps) {
  if (!src) return null;
  return (
    <div className="overflow-hidden rounded-lg aspect-square">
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
