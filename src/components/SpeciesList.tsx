type SpeciesListProps = {
  species: string[];
};

export function SpeciesList({ species }: SpeciesListProps) {
  return (
    <ul className="flex flex-wrap gap-2">
      {species.map((name) => (
        <li
          key={name}
          className="rounded-md border border-emerald-200 bg-emerald-50 px-3 py-1 text-sm font-medium text-emerald-900"
        >
          {name}
        </li>
      ))}
    </ul>
  );
}
