interface WalletInfoCardProps {
  icon: React.ReactNode;
  title: string;
  amount: string;
  className?: string;
}

export function WalletInfoCard({ icon, title, amount, className }: WalletInfoCardProps) {
  return (
    <section className={`depository border border-border rounded-lg bg-white mx-2 ${className}`}>
      <div className="p-2 flex flex-row justify-between font-bold text-card-info items-center">
        <div className="flex items-center gap-2">
          <div className="flex items-center justify-center w-8 h-8 rounded-sm bg-icon-background text-dark shadow-[0px_4px_4px_0px_#0000001A]">
            {icon}
          </div>
          <span className="text-secondary">{title}</span>
        </div>
        <span>{amount}</span>
      </div>
    </section>
  );
}
