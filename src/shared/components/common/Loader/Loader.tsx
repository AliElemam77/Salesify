export default function Loader() {
  return (
    <div className="flex items-center justify-center min-h-screen bg-background">
      <div className="relative">
        <div className="relative w-32 h-32">
          <div
            className="absolute w-full h-full rounded-full border-[3px] border-surface-elevated border-r-primary border-b-primary animate-spin"
            style={{ animationDuration: "3s" }}
          ></div>

          <div
            className="absolute w-full h-full rounded-full border-[3px] border-surface-elevated border-t-primary-light animate-spin"
            style={{ animationDuration: "2s", animationDirection: "reverse" }}
          ></div>
        </div>

        <div className="absolute inset-0 bg-linear-to-tr from-primary/10 via-transparent to-primary-light/5 animate-pulse rounded-full blur-sm"></div>
      </div>
    </div>
  );
}
