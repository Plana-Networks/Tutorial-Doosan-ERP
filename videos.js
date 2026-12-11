// The only file to edit when videos change. See README.md.
// Each video is [path under videos/ without extension, title, seconds, upload time 'DD-MM-YYYY HH:MM' (WIB)].
// The folder is the module. Replacing a video: set the new upload time.

// Module tabs, in display order. The folder name is the lower-case module name.
const MODULES = ['Sales', 'Procurement', 'Inventory', 'Production', 'Exim', 'Common'];

// Main flow: watched in this order, numbered, and played one after another.
const FLOW = [
  ['sales/smv-bulletin', 'SMV Operation Bulletin', 576, '10-12-2026 20:51'],
  ['sales/open-costing', 'Open Costing', 195, '10-12-2026 22:02'],
  ['sales/sample-request', 'Sample Request', 311, '10-12-2026 22:02'],
  ['sales/scan-to-sales-order', 'Scan PDF H&M sampai Sales Order', 197, '10-12-2026 22:11'],
  ['sales/costing-link-order-bom', 'Link Open Costing dan Order BOM', 377, '10-12-2026 22:42'],
  ['sales/factory-allocation-wi', 'Factory Allocation dan Working Instruction', 250, '10-12-2026 23:01'],
  ['sales/change-request-report', 'Order Change Request dan Sales Report', 216, '10-12-2026 23:12'],
  ['procurement/purchase-order', 'Purchase Order', 245, '11-12-2026 09:22'],
  ['procurement/goods-receipt', 'Goods Receipt', 373, '11-12-2026 09:43'],
  ['procurement/three-way-match', 'Three-Way Match', 171, '11-12-2026 09:51'],
  ['procurement/procurement-reports', 'Procurement Reports', 202, '11-12-2026 10:00'],
  ['inventory/initial-stock', 'Initial Stock', 446, '11-12-2026 10:29'],
  ['inventory/stock-out', 'Stock Out and Return', 328, '11-12-2026 11:36'],
  ['inventory/cycle-count', 'Cycle Count', 276, '11-12-2026 10:38'],
  ['inventory/inventory-valuation', 'Inventory Valuation', 205, '11-12-2026 10:56'],
  ['inventory/inventory-reports', 'Inventory Reports', 213, '11-12-2026 10:56'],
  ['production/production-order', 'Production Order and Line Allocation', 476, '11-12-2026 12:06'],
  ['production/production-schedule', 'Production Schedule', 300, '11-12-2026 12:20'],
  ['production/cutting-issue-order', 'Cutting Issue Order and Cutting', 361, '11-12-2026 12:48'],
  ['production/production-output', 'Production Output and Output Upload', 466, '11-12-2026 13:21'],
  ['production/qc', 'Production QC', 387, '11-12-2026 13:34'],
  ['production/subcon-order', 'Subcon Order', 356, '11-12-2026 13:56'],
  ['production/production-reports', 'Production Reports', 212, '11-12-2026 14:08'],
  ['exim/export-shipment', 'Export Shipment', 554, '11-12-2026 15:16'],
  ['exim/bc-document', 'BC Document', 681, '11-12-2026 16:13'],
  ['exim/it-inventory-reconciliation', 'IT Inventory and Bonded Reconciliation', 446, '11-12-2026 16:36'],
  ['exim/customs-report', 'Customs Report and Customs Portal', 262, '11-12-2026 16:44'],
];

// Extra material: not a step of the flow. Watched in any order.
const EXTRAS = [
  ['common/company-user', 'Company, User, dan User Level', 252, '10-12-2026 18:10'],
  ['common/organisasi', 'Department, Employee, dan Penomoran Dokumen', 205, '10-12-2026 19:59'],
  ['common/product', 'Item, Kategori, dan UOM', 335, '10-12-2026 19:59'],
  ['common/partner-lokasi', 'Customer, Supplier, Market, Region, Warehouse, dan Line', 368, '10-12-2026 19:59'],
  ['common/finance', 'COA, Currency, Kurs, Bank, Asset, Tax, dan Costing', 376, '10-12-2026 19:59'],
  ['common/atribut-lain', 'Size, Color, Season, Quality, SMV, Customs, Code, dan Log', 428, '10-12-2026 19:59'],
];
