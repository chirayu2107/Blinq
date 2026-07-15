import DashboardLayout from "@/components/dashboard/dashboard-layout"
import TransactionsContent from "@/components/transactions/transactions-content"

export default function TransactionsPage() {
  return (
    <DashboardLayout>
      <div className="flex flex-col space-y-6 animate-in fade-in duration-500">
        <div>
          <h1 className="text-3xl font-bold tracking-tighter font-sans">Transactions</h1>
          <p className="text-muted-foreground mt-1">View and filter all your historical transactions.</p>
        </div>
        <TransactionsContent />
      </div>
    </DashboardLayout>
  )
}
