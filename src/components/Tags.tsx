import { useTags } from "../hooks/useTags";

export function Tags() {
  const { data: tags } = useTags({
    pagination: {
      pageSize: 12,
    },
  });

  return (
    <div className="pb-3">
      <div className="bg-gray-100 py-2 px-4 mb-3">
        <h3 className="m-0 font-bold">Tags</h3>
      </div>
      <div className="flex flex-wrap -m-1">
        {tags?.items &&
          tags.items.map((tag, index) => (
            <a
              key={index}
              href="#"
              className="m-1 px-3 py-1 border border-gray-400 text-gray-600 hover:bg-gray-200 text-sm rounded"
            >
              {tag.name}
            </a>
          ))}
      </div>
    </div>
  );
}
