// The only file to edit when videos change. See README.md.
// Each video is [path under videos/ without extension, title, seconds, upload time 'DD-MM-YYYY HH:MM' (WIB)].
// The folder is the module. Replacing a video: set the new upload time.

// Module tabs, in display order. The folder name is the lower-case module name.
const MODULES = ['Sales', 'Procurement', 'Inventory', 'Production', 'Exim', 'Common'];

// Main flow: watched in this order, numbered, and played one after another.
const FLOW = [
  ['sales/work-instruction', 'Terbitkan Working Instruction', 234, '10-12-2026 14:20'],
  ['production/production-order', 'Production Order', 167, '10-12-2026 14:20'],
  ['production/line-allocation', 'Alokasi Line dan Work Order', 227, '10-12-2026 14:20'],
  ['production/production-schedule', 'Jadwal Produksi Mingguan', 160, '10-12-2026 14:20'],
  ['production/cutting-issue-order', 'W/I Pengeluaran Bahan Cutting', 126, '10-12-2026 14:20'],
  ['inventory/stock-out', 'Stock Out', 106, '10-12-2026 14:20'],
  ['production/cutting', 'Potong dan Bundel', 131, '10-12-2026 14:20'],
  ['production/production-output', 'Output Produksi', 197, '10-12-2026 14:20'],
  ['production/qc', 'Inspeksi QC', 128, '10-12-2026 14:20'],
  ['production/work-completed', 'Work Completed', 119, '10-12-2026 14:20'],
];

// Extra material: not a step of the flow. Watched in any order.
const EXTRAS = [
  ['common/company-user', 'Company, User, dan User Level', 252, '10-12-2026 18:10'],
];
