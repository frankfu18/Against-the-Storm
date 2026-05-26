type ResourceListProps = {
  resources: string[];
};

export function ResourceList({ resources }: ResourceListProps) {
  return (
    <ul className="divide-y divide-stone-200 rounded-md border border-stone-200 bg-white">
      {resources.map((resource) => (
        <li key={resource} className="px-3 py-2 text-sm text-stone-800">
          {resource}
        </li>
      ))}
    </ul>
  );
}
