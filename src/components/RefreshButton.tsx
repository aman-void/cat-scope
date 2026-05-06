interface RefreshButtonProps {
  disabled?: boolean;
  onClick: () => void;
}

export function RefreshButton({ disabled = false, onClick }: RefreshButtonProps) {
  return (
    <button
      className="rounded-md bg-cyan-800 px-5 py-3 text-sm font-semibold text-white transition hover:bg-cyan-900 disabled:cursor-not-allowed disabled:bg-slate-300"
      type="button"
      disabled={disabled}
      onClick={onClick}
    >
      Load new image
    </button>
  );
}
