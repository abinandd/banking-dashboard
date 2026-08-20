import { Component, signal } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';

interface NavItem {
  label: string;
  path: string;
  icon: string;
}

interface NavGroup {
  label: string;
  items: NavItem[];
}

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  protected readonly title = signal('banking-dashboard');

  protected readonly navGroups: NavGroup[] = [
    {
      label: 'Dashboard',
      items: [
        { label: 'Total Balance', path: '/dashboard/total-balance', icon: '◆' },
        { label: 'Available Balance', path: '/dashboard/available-balance', icon: '◇' },
        { label: 'Account Activity', path: '/dashboard/account-activity', icon: '≡' },
        { label: 'Recent Transactions', path: '/dashboard/recent-transactions', icon: '⇄' },
        { label: 'Spending Chart', path: '/dashboard/spending-chart', icon: '◔' },
        { label: 'Income vs Expense', path: '/dashboard/income-expense', icon: '↕' },
        { label: 'Transaction Volume', path: '/dashboard/transaction-volume', icon: '▤' },
      ],
    },
    {
      label: 'Accounts',
      items: [
        { label: 'All Accounts', path: '/accounts/all-accounts', icon: '▣' },
        { label: 'Account Details', path: '/accounts/account-details', icon: '▢' },
        { label: 'Account Ledger', path: '/accounts/account-ledger', icon: '▦' },
        { label: 'Account Status', path: '/accounts/account-status', icon: '●' },
        { label: 'Balance History', path: '/accounts/balance-history', icon: '⌁' },
      ],
    },
    {
      label: 'Transactions',
      items: [
        { label: 'All Transactions', path: '/transactions/all-transactions', icon: '⇅' },
        { label: 'Search', path: '/transactions/search', icon: '⌕' },
        { label: 'Filters', path: '/transactions/filters', icon: '⏚' },
        { label: 'Transaction Details', path: '/transactions/transaction-details', icon: '▤' },
        { label: 'Timeline', path: '/transactions/transaction-timeline', icon: '⏱' },
      ],
    },
    {
      label: 'Transfers',
      items: [
        { label: 'New Transfer', path: '/transfers/new-transfer', icon: '＋' },
        { label: 'Transfer History', path: '/transfers/transfer-history', icon: '↻' },
        { label: 'Scheduled Transfers', path: '/transfers/scheduled-transfers', icon: '◷' },
        { label: 'Transfer Status', path: '/transfers/transfer-status', icon: '✓' },
        { label: 'Confirmation', path: '/transfers/transfer-confirmation', icon: '✔' },
      ],
    },
    {
      label: 'Ledger',
      items: [
        { label: 'General Ledger', path: '/ledger/general-ledger', icon: '▦' },
        { label: 'Double Entry', path: '/ledger/double-entry', icon: '⇌' },
        { label: 'Debit / Credit', path: '/ledger/debit-credit', icon: '±' },
        { label: 'Balance Verification', path: '/ledger/balance-verification', icon: '✓' },
        { label: 'Transaction Details', path: '/ledger/ledger-transaction-details', icon: '▤' },
      ],
    },
    {
      label: 'Reconciliation',
      items: [
        { label: 'Status', path: '/reconciliation/reconciliation-status', icon: '◐' },
        { label: 'Matched', path: '/reconciliation/matched', icon: '✓' },
        { label: 'Mismatched', path: '/reconciliation/mismatched', icon: '✕' },
        { label: 'Pending', path: '/reconciliation/pending', icon: '◷' },
        { label: 'Reports', path: '/reconciliation/reconciliation-reports', icon: '▤' },
      ],
    },
    {
      label: 'Fraud & Risk',
      items: [
        { label: 'Risk Dashboard', path: '/fraud-and-risk/risk-dashboard', icon: '⚠' },
        { label: 'Fraud Alerts', path: '/fraud-and-risk/fraud-alerts', icon: '⚑' },
        { label: 'Blocked Transactions', path: '/fraud-and-risk/blocked-transactions', icon: '⛔' },
        { label: 'Risk Scores', path: '/fraud-and-risk/risk-scores', icon: '◔' },
      ],
    },
    {
      label: 'Customers',
      items: [
        { label: 'Customer List', path: '/customers/customer-list', icon: '☰' },
        { label: 'Customer Details', path: '/customers/customer-details', icon: '◆' },
        { label: 'Customer Accounts', path: '/customers/customer-accounts', icon: '▣' },
      ],
    },
    {
      label: 'System',
      items: [
        { label: 'System Health', path: '/system-health', icon: '♥' },
        { label: 'Audit Logs', path: '/audit-logs', icon: '▤' },
        { label: 'Notifications', path: '/notifications', icon: '🔔' },
        { label: 'Settings', path: '/settings', icon: '⚙' },
      ],
    },
  ];
}
