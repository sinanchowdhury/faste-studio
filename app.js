<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">

    <title>FASTE STUDIO — Business Management System</title>

    <!-- Tailwind -->
    <script src="https://cdn.tailwindcss.com"></script>

    <style>
        * {
            box-sizing: border-box;
        }

        body {
            margin: 0;
            font-family: Arial, Helvetica, sans-serif;
            background: #f1f5f9;
            color: #0f172a;
        }

        .page-content {
            display: none;
        }

        .page-content.active {
            display: block;
        }

        .sidebar-button.active {
            background: #1e293b;
            color: white;
        }

        .modal {
            display: none;
            position: fixed !important;
            top: 0 !important;
            right: 0 !important;
            bottom: 0 !important;
            left: 0 !important;
            width: 100vw !important;
            height: 100vh !important;
            z-index: 2147483000 !important;
            background: rgba(15, 23, 42, .65) !important;
            align-items: center;
            justify-content: center;
            padding: 20px;
            overflow-y: auto;
        }

        #auth-modal {
            position: fixed !important;
            inset: 0 !important;
            width: 100vw !important;
            height: 100vh !important;
            z-index: 2147483640 !important;
        }

        #auth-modal > div {
            position: relative !important;
            width: min(100%, 420px) !important;
            max-height: calc(100vh - 40px);
            overflow-y: auto;
            margin: auto !important;
        }

        body.auth-open {
            overflow: hidden !important;
        }

        .modal.active {
    display: flex !important;
}

        input,
        select,
        textarea {
            outline: none;
        }

        table {
            min-width: 700px;
        }

        .table-wrapper {
            overflow-x: auto;
        }

        .card {
            background: white;
            border: 1px solid #e2e8f0;
            border-radius: 14px;
            padding: 20px;
            box-shadow: 0 2px 8px rgba(15, 23, 42, .04);
        }


        .sale-item-row {
            border: 1px solid #cbd5e1;
            border-radius: 14px;
            background: #ffffff;
            padding: 16px;
            box-shadow: 0 2px 7px rgba(15, 23, 42, .05);
        }
        .sale-item-row .sale-item-fields {
            display: grid;
            grid-template-columns: minmax(180px, 2fr) minmax(90px, .7fr) minmax(130px, 1fr) auto;
            gap: 10px;
            align-items: end;
        }
        .sale-item-row .sale-line-summary {
            display: grid;
            grid-template-columns: repeat(4, minmax(0, 1fr));
            gap: 8px;
            margin-top: 12px;
        }
        .sale-item-row .sale-line-summary > div {
            border-radius: 9px;
            background: #f8fafc;
            padding: 10px 12px;
            min-width: 0;
        }
        .report-store-card { width: 100%; border: 1px solid #e2e8f0; transition: border-color .15s, box-shadow .15s; }
        .report-store-card-active { border-color: #0f172a !important; box-shadow: 0 0 0 2px rgba(15,23,42,.12); background: #f8fafc; }
        .report-store-check { display: inline-flex; flex-shrink: 0; border-radius: 999px; background: #e2e8f0; color: #334155; font-size: 11px; font-weight: 700; padding: 5px 9px; }
        .report-store-metric { background: #f8fafc; border-radius: 8px; padding: 8px 10px; display: flex; flex-direction: column; gap: 3px; }
        .report-store-metric span { font-size: 11px; color: #64748b; }
        .report-store-metric strong { font-size: 14px; color: #0f172a; }
        .report-store-history-card { min-width: 0; }
        .report-history-scroll { max-height: 340px; overflow: auto; }
        #report-store-cards {
            max-height: 340px;
            overflow-y: auto;
            overscroll-behavior: contain;
            padding: 4px 8px 4px 4px;
            border: 1px solid #e2e8f0;
            border-radius: 12px;
            background: #f8fafc;
        }
        #report-store-cards label { min-width: 0; }
        @media (max-width: 760px) {
            .sale-item-row .sale-item-fields { grid-template-columns: 1fr 1fr; }
            .sale-item-row .sale-line-summary { grid-template-columns: 1fr 1fr; }
        }

        .section-title {
            font-size: 22px;
            font-weight: 700;
        }

        .muted {
            color: #64748b;
            font-size: 14px;
        }

        .stat-value {
            font-size: 25px;
            font-weight: 800;
            margin-top: 8px;
        }

        .btn {
            border: 0;
            border-radius: 8px;
            padding: 9px 14px;
            cursor: pointer;
            font-weight: 600;
        }

        .btn-primary {
            background: #0f172a;
            color: white;
        }

        .btn-primary:hover {
            background: #1e293b;
        }

        .btn-danger {
            background: #dc2626;
            color: white;
        }

        .btn-green {
            background: #16a34a;
            color: white;
        }

        .form-input {
            width: 100%;
            border: 1px solid #cbd5e1;
            border-radius: 8px;
            padding: 10px 12px;
            background: white;
        }

        .form-label {
            display: block;
            font-size: 13px;
            font-weight: 600;
            margin-bottom: 6px;
            color: #334155;
        }

        .empty-state {
            padding: 45px 20px;
            text-align: center;
            color: #64748b;
        }

        @media (max-width: 900px) {
            aside {
                width: 220px !important;
            }

            main {
                margin-left: 220px !important;
            }
        }

        @media (max-width: 700px) {
            aside {
                position: relative !important;
                width: 100% !important;
                height: auto !important;
            }

            main {
                margin-left: 0 !important;
            }

            .mobile-grid {
                grid-template-columns: 1fr !important;
            }
        }
    </style>
</head>

<body>

<!-- =========================================================
     SIDEBAR
========================================================= -->

<aside class="fixed left-0 top-0 h-screen w-64 bg-slate-950 text-slate-300 p-4 overflow-y-auto">

    <div class="mb-8 px-2">
        <h1 class="text-2xl font-black text-white">
            FASTE STUDIO
        </h1>
        <p class="text-xs text-slate-500 mt-1">
            Business Management
        </p>
    </div>

    <nav class="space-y-1">

        <button
            id="nav-dashboard"
            onclick="showPage('dashboard')"
            class="sidebar-button w-full text-left px-4 py-3 rounded-lg hover:bg-slate-800">
            Dashboard
        </button>

        <button
            id="nav-product-list"
            onclick="showPage('product-list')"
            class="sidebar-button w-full text-left px-4 py-3 rounded-lg hover:bg-slate-800">
            Products
        </button>

        <button
            id="nav-production"
            onclick="showPage('production')"
            class="sidebar-button w-full text-left px-4 py-3 rounded-lg hover:bg-slate-800">
            Production
        </button>

        <button
            id="nav-product-house"
            onclick="showPage('product-house')"
            class="sidebar-button w-full text-left px-4 py-3 rounded-lg hover:bg-slate-800">
            Stock Overview
        </button>

        <button
            id="nav-sale"
            onclick="showPage('sale')"
            class="sidebar-button w-full text-left px-4 py-3 rounded-lg hover:bg-slate-800">
            Sales
        </button>

        <button
            id="nav-balance"
            onclick="showPage('balance')"
            class="sidebar-button w-full text-left px-4 py-3 rounded-lg hover:bg-slate-800">
            Balance
        </button>

        <button id="nav-store-due" onclick="showPage('store-due')" class="sidebar-button w-full text-left px-4 py-3 rounded-lg hover:bg-slate-800">
            Store Due
        </button>

        <button id="nav-sellers" onclick="showPage('sellers')" class="sidebar-button w-full text-left px-4 py-3 rounded-lg hover:bg-slate-800">
            Sellers
        </button>

        <button
            id="nav-stores"
            onclick="showPage('stores')"
            class="sidebar-button w-full text-left px-4 py-3 rounded-lg hover:bg-slate-800">
            Stores
        </button>

        <button
            id="nav-report"
            onclick="showPage('report')"
            class="sidebar-button w-full text-left px-4 py-3 rounded-lg hover:bg-slate-800">
            Reports
        </button>

    </nav>

    <div class="mt-8 border-t border-slate-800 pt-4">
        <div id="user-display" class="text-sm text-slate-400 px-2 mb-3"></div>

        <button
            onclick="handleLogout()"
            class="w-full px-4 py-2 rounded-lg bg-red-600 hover:bg-red-700 text-white font-semibold">
            Logout
        </button>
    </div>

</aside>


<!-- =========================================================
     MAIN
========================================================= -->

<main class="ml-64 min-h-screen">

    <!-- TOPBAR -->

    <header class="bg-white border-b border-slate-200 px-6 py-4 sticky top-0 z-40">

        <div class="flex items-center justify-between gap-4">

            <div>
                <h2 class="font-bold text-xl">
                    FASTE STUDIO
                </h2>
                <p class="text-xs text-slate-500">
                    Business Management System
                </p>
            </div>

            <div
                id="header-actions"
                class="flex items-center gap-2">
            </div>

        </div>

    </header>


    <div class="p-6">


<!-- =========================================================
     DASHBOARD
========================================================= -->

<section id="page-dashboard" class="page-content active">

    <div class="mb-6">
        <h2 class="section-title">Dashboard</h2>
        <p class="muted">Sales, production targets, and inventory at a glance.</p>
    </div>


    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">

        <div class="card">
            <p class="muted">Admin Income</p>
            <div id="dash-admin-income" class="stat-value">৳0</div>
        </div>

        <div class="card">
            <p class="muted">Investor Income</p>
            <div id="dash-investor-income" class="stat-value">৳0</div>
        </div>

        <div class="card">
            <p class="muted">Manager Income</p>
            <div id="dash-manager-income" class="stat-value">৳0</div>
        </div>

        <div class="card">
            <p class="muted">Seller Income</p>
            <div id="dash-seller-income" class="stat-value">৳0</div>
        </div>

    </div>


    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">

        <div class="card">
            <p class="muted">FASTE STUDIO Fund</p>
            <div id="dash-faste-studio-fund" class="stat-value">৳0</div>
        </div>

        <div class="card">
            <p class="muted">Current Stock</p>
            <div id="dash-total-stock" class="stat-value">0</div>
        </div>

        <div class="card">
            <p class="muted">Total Sets Sold</p>
            <div id="dash-total-sets-sold" class="stat-value">0</div>
        </div>

        <div class="card">
            <p class="muted">Total Sales</p>
            <div id="dash-total-sales" class="stat-value">৳0</div>
        </div>

    </div>


    <div class="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-6">

        <div class="card">
            <p class="muted">Gross Profit</p>
            <div id="dash-total-gross-profit" class="stat-value">৳0</div>
        </div>

        <div class="card">
            <p class="muted">Stock Value</p>
            <div id="dash-stock-val" class="stat-value">৳0</div>
        </div>

        <div class="card">
            <p class="muted">Current Balance</p>
            <div id="dash-current-balance" class="stat-value">৳0</div>
        </div>

    </div>


    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <div class="card"><p class="muted">Product Types</p><div id="dash-product-count" class="stat-value">0</div></div>
        <div class="card"><p class="muted">Production Records</p><div id="dash-production-count" class="stat-value">0</div></div>
        <div class="card"><p class="muted">Stores</p><div id="dash-store-count" class="stat-value">0</div></div>
        <div class="card"><p class="muted">Sellers</p><div id="dash-seller-count" class="stat-value">0</div><p class="muted mt-1">Tracked seller accounts</p></div>
        <div class="card"><p class="muted">Seller Balances</p><div id="dash-seller-balances" class="stat-value">৳0</div></div>
        <div class="card"><p class="muted">Stock Sets</p><div id="dash-stock-sets" class="stat-value">0</div></div>
    </div>

    <div class="grid grid-cols-1 xl:grid-cols-3 gap-4 mb-6">
        <div class="card xl:col-span-2">
            <div class="flex flex-wrap items-center justify-between gap-3 mb-4">
                <div><h3 class="font-bold text-lg">Sets Made vs. Sets Sold</h3><p class="muted">Monthly production and sales activity</p></div>
                <span class="text-xs text-slate-500">Last 6 months</span>
            </div>
            <div style="height:280px"><canvas id="dashboard-sets-chart" aria-label="Monthly sets produced and sold chart"></canvas></div>
        </div>
        <div class="card">
            <h3 class="font-bold text-lg mb-1">Production Target</h3>
            <p class="muted mb-4">Set how many sets you want to make.</p>
            <label class="form-label" for="production-target-input">Target sets</label>
            <div class="flex gap-2 mb-4"><input id="production-target-input" type="number" min="0" step="1" class="form-input" placeholder="e.g. 1000"><button class="btn btn-primary" type="button" onclick="saveProductionTarget()">Save</button></div>
            <div class="text-sm text-slate-600 mb-2 flex justify-between"><span>Produced</span><strong id="target-produced-label">0 / 0 sets</strong></div>
            <div class="w-full rounded-full bg-slate-200 overflow-hidden" style="height:12px"><div id="production-target-progress" class="bg-emerald-600 rounded-full" style="height:12px;width:0%"></div></div>
            <p id="production-target-status" class="muted mt-3">Set a target to track production progress.</p>
        </div>
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-6">
        <div class="card"><h3 class="font-bold text-lg mb-1">Stock by Product Type</h3><p class="muted mb-3">How current sets are distributed</p><div style="height:260px"><canvas id="dashboard-stock-chart" aria-label="Current stock by product type chart"></canvas></div></div>
        <div class="card"><h3 class="font-bold text-lg mb-1">Stock Snapshot</h3><p class="muted mb-4">Inventory currently available in your stock</p><div class="grid grid-cols-2 gap-3"><div class="rounded-lg bg-slate-50 p-4"><p class="muted">Sets in Stock</p><div id="dash-stock-snapshot-sets" class="stat-value">0</div></div><div class="rounded-lg bg-slate-50 p-4"><p class="muted">Pieces in Stock</p><div id="dash-stock-snapshot-pcs" class="stat-value">0</div></div><div class="rounded-lg bg-slate-50 p-4"><p class="muted">Sets Produced</p><div id="dash-produced-sets" class="stat-value">0</div></div><div class="rounded-lg bg-slate-50 p-4"><p class="muted">Sets Sold</p><div id="dash-sold-sets" class="stat-value">0</div></div></div><button type="button" onclick="showPage('product-house')" class="btn btn-primary mt-4">Open Stock Overview</button></div>
    </div>

    <div class="card">

        <div class="flex justify-between items-center mb-4">
            <div>
                <h3 class="font-bold text-lg">Recent Sales</h3>
                <p class="muted">Latest sales activity</p>
            </div>
        </div>

        <div id="dash-recent-sales-list">
            <div class="empty-state">
                No recent sales.
            </div>
        </div>

    </div>

</section>


<!-- =========================================================
     PRODUCT LIST
========================================================= -->

<section id="page-product-list" class="page-content">

    <div class="flex flex-wrap justify-between items-center gap-4 mb-6">

        <div>
            <h2 class="section-title">Product List</h2>
            <p class="muted">
                Manage all your product types and specifications.
            </p>
        </div>

        <button
            onclick="openModal('add-product-modal')"
            class="btn btn-primary">
            + Add Product
        </button>

    </div>


    <div class="card mb-6">

        <label class="form-label">
            Search Product
        </label>

        <input
            id="search-product-input"
            class="form-input"
            type="text"
            placeholder="Search by code or type..."
            oninput="renderProductList()">

    </div>


    <div id="product-type-breakdown-cards" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6"></div>
    <div id="product-card-grid" class="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4 mb-6"></div>

    <div class="card hidden">
        <div class="table-wrapper">
            <table
                id="product-list-table"
                class="w-full text-sm">

                <thead>
                    <tr class="border-b bg-slate-50 text-left">
                        <th class="p-3">No.</th>
                        <th class="p-3">Code</th>
                        <th class="p-3">Type</th>
                        <th class="p-3">Full Size</th>
                        <th class="p-3">Pcs / Set</th>
                        <th class="p-3">Piece Size</th>
                        <th class="p-3">Created</th>
                    </tr>
                </thead>

                <tbody id="product-list-body"></tbody>

            </table>

        </div>

    </div>

</section>


<!-- =========================================================
     PRODUCTION
========================================================= -->

<section id="page-production" class="page-content">

    <div class="mb-6">
        <h2 class="section-title">Production</h2>
        <p class="muted">
            Record production and production costs.
        </p>
    </div>


    <div class="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-6">

        <div class="card">
            <p class="muted">Total Pieces</p>
            <div id="prod-summary-total-pcs" class="stat-value">0</div>
        </div>

        <div class="card">
            <p class="muted">Total Sets</p>
            <div id="prod-summary-total-sets" class="stat-value">0</div>
        </div>

        <div class="card">
            <p class="muted">Summary Period</p>

            <select
                id="prod-summary-filter"
                class="form-input mt-2"
                onchange="renderProdSummary()">
                <option value="all">All Time</option>
                <option value="today">Today</option>
                <option value="month">This Month</option>
                <option value="year">This Year</option>
            </select>

        </div>

    </div>


    <div
        id="all-time-cost-breakdown"
        class="card mb-6">
    </div>


    <div class="card mb-6">

        <h3 class="font-bold text-lg mb-4">
            Add Production
        </h3>

        <form id="production-form">

            <div class="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">

                <div>
                    <label class="form-label">
                        Production Date
                    </label>

                    <input
                        id="prod-date"
                        type="date"
                        class="form-input"
                        required>
                </div>

                <div>
                    <label class="form-label">
                        Production Code
                    </label>

                    <input
                        id="prod-print-code"
                        type="text"
                        class="form-input"
                        placeholder="Production code"
                        required>
                </div>

                <div>
                    <label class="form-label">
                        Total Sets
                    </label>

                    <div
                        id="prod-total-sets-lbl"
                        class="form-input bg-slate-50">
                        0
                    </div>
                </div>

            </div>


            <div class="mb-6">

                <div class="flex justify-between items-center mb-3">

                    <h4 class="font-bold">
                        Products
                    </h4>

                    <button
                        type="button"
                        onclick="addProdItemRow()"
                        class="btn btn-primary">
                        + Add Item
                    </button>

                </div>

                <div
                    id="prod-items-container"
                    class="space-y-3">
                </div>

            </div>


            <div class="grid grid-cols-2 md:grid-cols-5 gap-3 mb-4">

                <div>
                    <label class="form-label">Sticker</label>
                    <input id="cost-sticker" type="number" min="0" step="0.01" value="0" class="form-input">
                </div>

                <div>
                    <label class="form-label">Board</label>
                    <input id="cost-board" type="number" min="0" step="0.01" value="0" class="form-input">
                </div>

                <div>
                    <label class="form-label">Poly</label>
                    <input id="cost-poly" type="number" min="0" step="0.01" value="0" class="form-input">
                </div>

                <div>
                    <label class="form-label">Tape</label>
                    <input id="cost-tape" type="number" min="0" step="0.01" value="0" class="form-input">
                </div>

                <div>
                    <label class="form-label">Transport</label>
                    <input id="cost-transport" type="number" min="0" step="0.01" value="0" class="form-input">
                </div>

                <div>
                    <label class="form-label">Fixed</label>
                    <input id="cost-fixed" type="number" min="0" step="0.01" value="0" class="form-input">
                </div>

                <div>
                    <label class="form-label">Ads</label>
                    <input id="cost-ads" type="number" min="0" step="0.01" value="0" class="form-input">
                </div>

                <div>
                    <label class="form-label">Cutting</label>
                    <input id="cost-cutting" type="number" min="0" step="0.01" value="0" class="form-input">
                </div>

                <div>
                    <label class="form-label">Packing</label>
                    <input id="cost-packing" type="number" min="0" step="0.01" value="0" class="form-input">
                </div>

            </div>


            <div class="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">

                <div class="card bg-slate-50">
                    <p class="muted">Total Pieces</p>
                    <div id="prod-total-pcs" class="stat-value">0</div>
                </div>

                <div class="card bg-slate-50">
                    <p class="muted">Total Cost</p>
                    <div id="prod-total-cost" class="stat-value">৳0</div>
                </div>

                <div class="card bg-slate-50">
                    <p class="muted">Cost / Set</p>
                    <div id="prod-cost-per-set" class="stat-value">৳0</div>
                </div>

            </div>


            <button
                type="submit"
                class="btn btn-primary">
                Save Production
            </button>

        </form>

    </div>


    <div class="card">

        <div class="flex flex-wrap justify-between items-center gap-3 mb-4">

            <h3 class="font-bold text-lg">
                Production History
            </h3>

            <input
                id="search-prod-input"
                type="text"
                class="form-input max-w-xs"
                placeholder="Search production..."
                oninput="filterProductionHistory()">

        </div>


        <div class="table-wrapper">

            <table
                id="production-history-table"
                class="w-full text-sm">

                <thead>
                    <tr class="border-b bg-slate-50 text-left">
                        <th class="p-3">#</th>
                        <th class="p-3">Date</th>
                        <th class="p-3">Code</th>
                        <th class="p-3">Sets Made</th>
                        <th class="p-3">Total Sets</th>
                        <th class="p-3">Pieces</th>
                        <th class="p-3">Sticker</th>
                        <th class="p-3">Board</th>
                        <th class="p-3">Poly</th>
                        <th class="p-3">Tape</th>
                        <th class="p-3">Transport</th>
                        <th class="p-3">Fixed</th>
                        <th class="p-3">Ads</th>
                        <th class="p-3">Cutting</th>
                        <th class="p-3">Packing</th>
                        <th class="p-3">Total Cost</th>
                        <th class="p-3">Cost / Set</th>
                        <th class="p-3">Action</th>
                    </tr>
                </thead>

                <tbody id="production-history-body"></tbody>

            </table>

        </div>

    </div>

</section>


<!-- =========================================================
     PRODUCT HOUSE
========================================================= -->

<section id="page-product-house" class="page-content">

    <div class="mb-6">
        <h2 class="section-title">Stock Overview</h2>
        <p class="muted">
            Current inventory levels, sets, pieces, and stock value.
        </p>
    </div>


    <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">

        <div class="card">
            <p class="muted">Total Pieces</p>
            <div id="house-total-pcs" class="stat-value">0</div>
        </div>

        <div class="card">
            <p class="muted">Total Sets</p>
            <div id="house-total-sets" class="stat-value">0</div>
        </div>
        <div class="card">
            <p class="muted">Stock Value</p>
            <div id="house-stock-value" class="stat-value">৳0</div>
        </div>
        <div class="card">
            <p class="muted">Product Batches</p>
            <div id="house-batch-count" class="stat-value">0</div>
        </div>

    </div>


    <div class="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-6">
        <div class="card"><h3 class="font-bold text-lg mb-3">Stock by Product Type</h3><div style="height:250px"><canvas id="stock-overview-chart" aria-label="Stock sets by product type"></canvas></div></div>
        <div class="card"><h3 class="font-bold text-lg mb-3">Inventory Summary</h3><div id="house-type-breakdown" class="grid grid-cols-1 sm:grid-cols-2 gap-3"></div></div>
    </div>


    <div class="card">

        <div class="flex flex-wrap justify-between gap-3 mb-4">

            <h3 class="font-bold text-lg">
                Current Stock
            </h3>

            <input
                id="search-house-input"
                class="form-input max-w-xs"
                type="text"
                placeholder="Search stock..."
                oninput="filterProductHouse()">

        </div>


        <div class="table-wrapper">

            <table
                id="house-table"
                class="w-full text-sm">

                <thead>
                    <tr class="border-b bg-slate-50 text-left">
                        <th class="p-3">Code</th>
                        <th class="p-3">Type</th>
                        <th class="p-3">Sets</th>
                        <th class="p-3">Pieces</th>
                        <th class="p-3">Cost / Set</th>
                        <th class="p-3">Date</th>
                        <th class="p-3">Action</th>
                    </tr>
                </thead>

                <tbody id="product-house-body"></tbody>

            </table>

        </div>

    </div>

</section>


<!-- =========================================================
     SALES
========================================================= -->

<section id="page-sale" class="page-content">

    <div class="mb-6">
        <h2 class="section-title">Sales</h2>
        <p class="muted">
            Record product sales and calculate profit distribution.
        </p>
    </div>


    <div class="card mb-6">

        <form id="sale-form">

            <div class="grid grid-cols-1 md:grid-cols-4 gap-4 mb-5">

                <div>
                    <label class="form-label">
                        Sale Date
                    </label>

                    <input
                        id="sale-date"
                        type="date"
                        class="form-input"
                        required>
                </div>

                <div>
                    <label class="form-label">
                        Seller Name
                    </label>

                    <select id="sale-seller-id" class="form-input" required>
                        <option value="">Select seller</option>
                    </select>
                </div>

                <div>
                    <label class="form-label">
                        Store
                    </label>

                    <select
                        id="sale-store-id"
                        class="form-input">
                        <option value="">Select Store</option>
                    </select>
                </div>

                <div>
                    <label class="form-label" for="sale-paid-amount">Paid Amount (৳)</label>
                    <input id="sale-paid-amount" type="number" min="0" step="0.01" class="form-input" placeholder="Blank = full payment">
                    <p class="muted text-xs mt-1">Only received money is added to Balance.</p>
                </div>

            </div>


            <div class="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-5" id="sale-top-income-summary">
                <div class="card bg-slate-50"><p class="muted">Seller Income / Set (sum)</p><div id="sale-top-seller-rate" class="stat-value">৳0</div></div>
                <div class="card bg-slate-50"><p class="muted">Manager Income / Set (sum)</p><div id="sale-top-manager-rate" class="stat-value">৳0</div></div>
                <div class="card bg-slate-50"><p class="muted">Total Seller Income</p><div id="sale-top-seller-total" class="stat-value">৳0</div></div>
                <div class="card bg-slate-50"><p class="muted">Total Manager Income</p><div id="sale-top-manager-total" class="stat-value">৳0</div></div>
            </div>

            <div class="mb-5">

                <div class="flex justify-between items-center mb-3">

                    <h3 class="font-bold">
                        Sale Items
                    </h3>

                    <button
                        type="button"
                        onclick="addSaleItemRow()"
                        class="btn btn-primary">
                        + Add Item
                    </button>

                </div>

                <div
                    id="sale-items-container"
                    class="space-y-3">
                </div>

            </div>


            <div class="grid grid-cols-2 md:grid-cols-5 gap-4">

                <div class="card bg-slate-50">
                    <p class="muted">Total Sets</p>
                    <div id="sale-lbl-total-sets" class="stat-value">0</div>
                </div>

                <div class="card bg-slate-50">
                    <p class="muted">Total Pieces</p>
                    <div id="sale-lbl-total-pcs" class="stat-value">0</div>
                </div>

                <div class="card bg-slate-50">
                    <p class="muted">Cost</p>
                    <div id="sale-lbl-cost" class="stat-value">৳0</div>
                </div>

                <div class="card bg-slate-50">
                    <p class="muted">Total Sale</p>
                    <div id="sale-lbl-total-sale" class="stat-value">৳0</div>
                </div>

                <div class="card bg-slate-50">
                    <p class="muted">Gross Profit</p>
                    <div id="sale-lbl-gross-profit" class="stat-value">৳0</div>
                    <p class="muted mt-1">Sale − Cost − Seller − Manager</p>
                </div>

            </div>


            <div class="grid grid-cols-2 md:grid-cols-4 gap-4 mt-4">

                <div class="card">
                    <p class="muted">Seller Payout</p>
                    <div id="sale-lbl-seller-profit" class="font-bold text-xl">৳0</div>
                </div>

                <div class="card">
                    <p class="muted">Manager Payout</p>
                    <div id="sale-lbl-manager-profit" class="font-bold text-xl">৳0</div>
                </div>

                <div class="card">
                    <p class="muted">Investor Profit (10%)</p>
                    <div id="sale-lbl-investor-profit" class="font-bold text-xl">৳0</div>
                </div>

                <div class="card">
                    <p class="muted">Admin Profit</p>
                    <div id="sale-lbl-admin-profit" class="font-bold text-xl">৳0</div>
                </div>

            </div>


            <button
                type="submit"
                class="btn btn-primary mt-5">
                Save Sale
            </button>

        </form>

    </div>


    <div class="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div class="card"><p class="muted">All Time Sets Sold</p><div id="sale-summary-total-sets" class="stat-value">0</div></div>
        <div class="card"><p class="muted">All Time Pieces Sold</p><div id="sale-summary-total-pcs" class="stat-value">0</div></div>
        <div class="card"><p class="muted">All Time Sales</p><div id="sale-summary-total-sale" class="stat-value">৳0</div></div>
    </div>

    <div class="card">

        <div class="flex flex-wrap justify-between gap-3 mb-4">

            <h3 class="font-bold text-lg">
                Sale History
            </h3>

            <input
                id="search-sale-input"
                type="text"
                class="form-input max-w-xs"
                placeholder="Search sales..."
                oninput="filterSaleHistory()">

        </div>


        <div class="table-wrapper">

            <table
                id="sale-history-table"
                class="w-full text-sm">

                <thead>
                    <tr class="border-b bg-slate-50 text-left">
                        <th class="p-3">Date</th>
                        <th class="p-3">Product Code</th>
                        <th class="p-3">Seller</th>
                        <th class="p-3">Store</th>
                        <th class="p-3">Sets</th>
                        <th class="p-3">Pieces</th>
                        <th class="p-3">Cost</th>
                        <th class="p-3">Sale</th>
                        <th class="p-3">Seller</th>
                        <th class="p-3">Manager</th>
                        <th class="p-3">Gross Profit</th>
                        <th class="p-3">Investor 10%</th>
                        <th class="p-3">Admin Profit</th>
                        <th class="p-3">Action</th>
                    </tr>
                </thead>

                <tbody id="sale-history-body"></tbody>

            </table>

        </div>

    </div>

</section>


<!-- =========================================================
     BALANCE / LEDGER
========================================================= -->

<section id="page-balance" class="page-content">

    <div class="flex flex-wrap justify-between items-center gap-4 mb-6">

        <div>
            <h2 class="section-title">Balance & Ledger</h2>
            <p class="muted">
                Manage income, expenses and withdrawals.
            </p>
        </div>

        <div class="flex gap-2 flex-wrap">

            <button
                onclick="openModal('add-transaction-modal')"
                class="btn btn-primary">
                + Transaction
            </button>

            <button
                id="add-role-amount-button"
                onclick="const d = $('amount-date'); if (d && !d.value) d.value = todayDate(); openModal('add-role-amount-modal');"
                class="btn btn-green">
                + Amount
            </button>

            <button
                onclick="openModal('add-withdrawal-modal')"
                class="btn btn-green">
                + Withdrawal
            </button>

        </div>

    </div>


    <div class="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">

        <div class="card">
            <p class="muted">Admin</p>
            <div id="ledger-admin-tot" class="stat-value">৳0</div>
        </div>

        <div class="card">
            <p class="muted">Investor</p>
            <div id="ledger-investor-tot" class="stat-value">৳0</div>
        </div>

        <div class="card">
            <p class="muted">Manager</p>
            <div id="ledger-manager-tot" class="stat-value">৳0</div>
        </div>

        <div class="card">
            <p class="muted">Seller</p>
            <div id="ledger-seller-tot" class="stat-value">৳0</div>
        </div>

    </div>


    <div class="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">

        <div class="card">
            <p class="muted">Total Income</p>
            <div id="ledger-total-income" class="stat-value">৳0</div>
        </div>

        <div class="card">
            <p class="muted">Total Expense</p>
            <div id="ledger-total-expense" class="stat-value">৳0</div>
        </div>

        <div class="card">
            <p class="muted">Net Impact</p>
            <div id="ledger-net-impact" class="stat-value">৳0</div>
        </div>

    </div>


    <div class="card mb-6">
        <div class="flex flex-wrap justify-between items-center gap-3 mb-4">
            <div>
                <h3 class="font-bold text-lg">Seller All-Time Income</h3>
                <p class="muted">Each seller's total earned, total withdrawn, and remaining payable.</p>
            </div>
        </div>
        <div class="table-wrapper">
            <table class="w-full text-sm">
                <thead><tr class="border-b bg-slate-50 text-left">
                    <th class="p-3">Seller</th><th class="p-3">All-Time Income</th><th class="p-3">All-Time Withdrawn</th><th class="p-3">Remaining</th>
                </tr></thead>
                <tbody id="seller-income-history-body"><tr><td class="p-3" colspan="4">No seller income history yet</td></tr></tbody>
            </table>
        </div>
    </div>

    <div class="card mb-6">

        <h3 class="font-bold text-lg mb-4">
            Withdrawals
        </h3>

        <div class="table-wrapper">

            <table class="w-full text-sm">

                <thead>
                    <tr class="border-b bg-slate-50 text-left">
                        <th class="p-3">Date</th>
                        <th class="p-3">Role</th>
                        <th class="p-3">Recipient</th>
                        <th class="p-3">Amount</th>
                        <th class="p-3">Note</th>
                        <th class="p-3">Action</th>
                    </tr>
                </thead>

                <tbody id="withdrawal-history-body"></tbody>

            </table>

        </div>

    </div>


    <div class="card">

        <div class="flex flex-wrap gap-3 mb-4">

            <input
                id="search-ledger-input"
                type="text"
                class="form-input max-w-xs"
                placeholder="Search ledger..."
                oninput="filterLedgerHistory()">

            <select
                id="filter-ledger-type"
                class="form-input max-w-xs"
                onchange="filterLedgerHistory()">

                <option value="">All Types</option>
                <option value="income">Income</option>
                <option value="expense">Expense</option>

            </select>

            <select
                id="ledger-seller-filter"
                class="form-input max-w-xs"
                onchange="renderLedger()">

                <option value="">All Sellers</option>

            </select>

        </div>


        <div class="table-wrapper">

            <table
                id="ledger-table"
                class="w-full text-sm">

                <thead>
                    <tr class="border-b bg-slate-50 text-left">
                        <th class="p-3">Date</th>
                        <th class="p-3">Type</th>
                        <th class="p-3">Title</th>
                        <th class="p-3">Amount</th>
                        <th class="p-3">Note</th>
                        <th class="p-3">Action</th>
                    </tr>
                </thead>

                <tbody id="ledger-history-body"></tbody>

            </table>

        </div>

    </div>

</section>


<!-- =========================================================
     SELLERS
========================================================= -->
<section id="page-sellers" class="page-content">
    <div class="flex flex-wrap justify-between items-center gap-4 mb-6">
        <div><h2 class="section-title">Seller Management</h2><p class="muted">Manage seller IDs, names, balances, and payouts.</p></div>
        <button onclick="openSellerModal()" class="btn btn-primary">+ Add Seller</button>
    </div>
    <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        <div class="card"><p class="muted">Total Sellers</p><div id="seller-count" class="stat-value">0</div></div>
        <div class="card"><p class="muted">Combined Seller Balance</p><div id="seller-total-balance" class="stat-value">৳0</div></div>
    </div>
    <div class="card mb-6"><label class="form-label" for="seller-search">Search sellers</label><input id="seller-search" class="form-input" placeholder="Search by seller ID or name" oninput="renderSellers()"></div>
    <div class="card"><div class="table-wrapper"><table class="w-full text-sm"><thead><tr class="border-b bg-slate-50 text-left"><th class="p-3">Seller ID</th><th class="p-3">Seller Name</th><th class="p-3">Current Balance</th><th class="p-3">Actions</th></tr></thead><tbody id="seller-list-body"><tr><td colspan="4" class="p-4">No sellers added yet.</td></tr></tbody></table></div></div>
</section>

<!-- =========================================================
     STORES
========================================================= -->

<section id="page-stores" class="page-content">

    <div class="flex flex-wrap justify-between items-center gap-4 mb-6">

        <div>
            <h2 class="section-title">Stores</h2>
            <p class="muted">
                Manage stores and selling locations.
            </p>
        </div>

        <button
            onclick="openStoreModal()"
            class="btn btn-primary">
            + Add Store
        </button>

    </div>


    <div id="store-area-summary" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6"></div>

    <div class="card mb-6">

        <div class="flex flex-wrap gap-4 items-center">

            <input id="store-search" class="form-input max-w-xs" placeholder="Search name, owner, phone..." oninput="renderStores()">
            <select
                id="store-area-filter"
                class="form-input max-w-xs"
                onchange="filterStoresByArea()">

                <option value="">All Areas</option>

            </select>

            <span
                id="store-count-label"
                class="font-semibold text-slate-600">
                0 stores
            </span>

        </div>

    </div>


    <div class="card">

        <div class="table-wrapper">

            <table class="w-full text-sm">

                <thead>
                    <tr class="border-b bg-slate-50 text-left">
                        <th class="p-3">No.</th>
                        <th class="p-3">Name</th>
                        <th class="p-3">Owner</th>
                        <th class="p-3">Area</th>
                        <th class="p-3">Phone</th>
                        <th class="p-3">WhatsApp</th>
                        <th class="p-3">Location</th>
                        <th class="p-3">Action</th>
                    </tr>
                </thead>

                <tbody id="store-list-body"></tbody>

            </table>

        </div>

    </div>

</section>


<!-- =========================================================
     STORE DUE
========================================================= -->
<section id="page-store-due" class="page-content">
    <div class="mb-6"><h2 class="section-title">Store Due</h2><p class="muted">Track unpaid store sales, collect payments and view payment history.</p></div>
    <div class="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div class="card"><p class="muted">Total Due</p><div id="store-due-total" class="stat-value">৳0</div></div>
        <div class="card"><p class="muted">Stores With Due</p><div id="store-due-store-count" class="stat-value">0</div></div>
        <div class="card"><p class="muted">Open Due Sales</p><div id="store-due-sale-count" class="stat-value">0</div></div>
    </div>
    <div class="card mb-6"><div class="flex flex-wrap gap-3 items-center"><input id="store-due-search" class="form-input max-w-sm" placeholder="Search store or sale ID" oninput="renderStoreDue()"><select id="store-due-filter" class="form-input max-w-xs" onchange="renderStoreDue()"><option value="all">All dues</option><option value="open">Unpaid balance only</option><option value="paid">Fully paid</option></select></div></div>
    <div class="card mb-6"><h3 class="font-bold text-lg mb-3">Outstanding Store Dues</h3><div class="table-wrapper"><table class="w-full text-sm"><thead><tr class="border-b bg-slate-50 text-left"><th class="p-3">Date</th><th class="p-3">Sale ID</th><th class="p-3">Store</th><th class="p-3">Total Sale</th><th class="p-3">Paid</th><th class="p-3">Due</th><th class="p-3">Action</th></tr></thead><tbody id="store-due-body"></tbody></table></div></div>
    <div class="card"><h3 class="font-bold text-lg mb-3">Payment History</h3><div class="table-wrapper"><table class="w-full text-sm"><thead><tr class="border-b bg-slate-50 text-left"><th class="p-3">Date</th><th class="p-3">Sale ID</th><th class="p-3">Store</th><th class="p-3">Payment</th><th class="p-3">Note</th></tr></thead><tbody id="store-due-payment-body"></tbody></table></div></div>
</section>

<!-- Collect due payment modal -->
<div id="store-due-payment-modal" class="modal">
  <div class="bg-white rounded-2xl w-full max-w-md p-6"><div class="flex justify-between items-center mb-4"><h3 class="font-bold text-lg">Collect Store Payment</h3><button type="button" class="btn btn-secondary" onclick="closeModal('store-due-payment-modal')">Close</button></div>
    <form id="store-due-payment-form" onsubmit="saveStoreDuePayment(event)"><input type="hidden" id="due-payment-sale-id"><p id="due-payment-sale-info" class="muted mb-3"></p><label class="form-label" for="due-payment-amount">Received Amount (৳)</label><input id="due-payment-amount" type="number" min="0.01" step="0.01" required class="form-input mb-3"><label class="form-label" for="due-payment-note">Note (optional)</label><input id="due-payment-note" class="form-input mb-4" placeholder="Payment reference / note"><button class="btn btn-primary" type="submit">Save Payment</button></form>
  </div>
</div>

<!-- =========================================================
     REPORT
========================================================= -->

<section id="page-report" class="page-content">

    <div class="mb-6">

        <h2 class="section-title">
            Store Report
        </h2>

        <p class="muted">
            Analyze sales and profit by store.
        </p>

    </div>


    <div class="card mb-6 p-5">

        <div class="flex flex-wrap items-center justify-between gap-3 mb-3">
            <div>
                <label class="form-label mb-1">Select Store</label>
                <p class="muted text-xs">Select a store to view only its summary and sales history.</p>
            </div>
            <span class="px-3 py-1 rounded-full bg-slate-100 text-slate-600 text-xs font-semibold">Store Report</span>
        </div>

        <div id="report-store-cards" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 mb-3" aria-label="Scrollable store selection"></div>
        <div id="report-store-history-panels" class="space-y-4 mt-4" aria-live="polite"><div class="card muted">Click a store above to show its sales history here.</div></div>
        <select
            id="report-store-select"
            class="form-input w-full min-h-[48px] hidden"
            onchange="generateStoreReport()"
            multiple
            size="5">
        </select>

    </div>


    <div class="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">

        <div class="card">
            <p class="muted">Total Sets</p>
            <div id="report-total-sets" class="stat-value">0</div>
        </div>

        <div class="card">
            <p class="muted">Total Sales</p>
            <div id="report-total-sales" class="stat-value">৳0</div>
        </div>

        <div class="card">
            <p class="muted">Total Profit</p>
            <div id="report-total-profit" class="stat-value">৳0</div>
        </div>

    </div>


    <div class="card mb-6">

        <div class="p-5 border-b">
            <h3 class="font-bold text-lg">Sales History by Date</h3>
            <p class="muted text-xs mt-1">See when each product was sold, which store received it, and how many sets were sold.</p>
        </div>

        <div class="table-wrapper">
            <table class="w-full text-sm">
                <thead>
                    <tr class="border-b bg-slate-50 text-left">
                        <th class="p-3">Date / Time</th>
                        <th class="p-3">Sale ID</th>
                        <th class="p-3">Store</th>
                        <th class="p-3">Area</th>
                        <th class="p-3">Product Code(s)</th>
                        <th class="p-3">Sets</th>
                        <th class="p-3">Pieces</th>
                        <th class="p-3">Sales</th>
                    </tr>
                </thead>
                <tbody id="report-history-body"></tbody>
            </table>
        </div>

    </div>

</section>



    </div>
</main>


<!-- =========================================================
     AUTH MODAL
========================================================= -->

<div
     
    id="auth-modal"
    class="modal">

    <div class="bg-white rounded-2xl w-full max-w-md p-6 shadow-2xl">

        <div class="text-center mb-6">

            <h2 class="text-2xl font-black">
                FASTE STUDIO
            </h2>

            <p id="auth-subtitle" class="text-sm text-slate-500 mt-1">
                Login to your FASTE STUDIO account
            </p>

        </div>


        <form id="auth-form">

            <div id="auth-name-group" class="mb-4">

                <label class="form-label">
                    Full Name
                </label>

                <input
                    id="auth-name"
                    type="text"
                    class="form-input"
                    placeholder="Your full name">

            </div>


            <div class="mb-4">

                <label class="form-label">
                    Email
                </label>

                <input
                    id="auth-email"
                    type="email"
                    class="form-input"
                    placeholder="you@example.com"
                    required>

            </div>


            <div class="mb-4">

                <label class="form-label">
                    Password
                </label>

                <input
                    id="auth-password"
                    type="password"
                    class="form-input"
                    placeholder="Password"
                    required>

            </div>


            <div
                id="auth-message"
                class="text-sm mb-4">
            </div>


            <button
                id="auth-submit-button"
                type="submit"
                class="btn btn-primary w-full">
                Login
            </button>

        </form>

        <div id="auth-pending" class="text-center" style="display:none;">
            <div class="text-4xl mb-3">⏳</div>
            <h3 class="text-lg font-bold mb-2">Waiting for Admin Approval</h3>
            <p class="text-sm text-slate-500">Your account was created successfully. An admin must approve your account before you can log in.</p>
        </div>


        <div class="text-center mt-4">

            <button
                id="auth-switch-button"
                type="button"
                class="text-sm text-blue-600 hover:underline">
                Create an account
            </button>

        </div>

    </div>

</div>


<!-- =========================================================
     ADMIN USER MANAGEMENT MODAL
========================================================= -->
<div id="admin-users-modal" class="modal">
    <div class="bg-white rounded-2xl w-full max-w-4xl p-6 shadow-2xl">
        <div class="flex items-center justify-between mb-5">
            <div>
                <h2 class="text-xl font-bold">User Management</h2>
                <p class="text-sm text-slate-500">Approve or disable registered users.</p>
            </div>
            <button type="button" onclick="closeAdminUsers()" class="text-slate-500 text-2xl">×</button>
        </div>
        <div class="table-wrapper">
            <table class="w-full text-sm">
                <thead>
                    <tr class="border-b bg-slate-50 text-left">
                        <th class="p-3">Name</th>
                        <th class="p-3">Email</th>
                        <th class="p-3">Role</th>
                        <th class="p-3">Status</th>
                        <th class="p-3">Action</th>
                    </tr>
                </thead>
                <tbody id="admin-users-body"></tbody>
            </table>
        </div>
    </div>
</div>


<!-- =========================================================
     ADD PRODUCT MODAL
========================================================= -->

<div id="add-product-modal" class="modal">

    <div class="bg-white rounded-2xl w-full max-w-lg p-6">

        <div class="flex justify-between items-center mb-5">

            <h2 class="text-xl font-bold">
                Add Product
            </h2>

            <button
                onclick="closeModal('add-product-modal')"
                class="text-slate-500 text-xl">
                ×
            </button>

        </div>


        <form id="product-form">

            <div class="space-y-4">

                <div>
                    <label class="form-label">Product Code</label>
                    <input id="p-code" class="form-input" required>
                </div>

                <div>
                    <label class="form-label">Product Type</label>
                    <input id="p-type" class="form-input" required>
                </div>

                <div>
                    <label class="form-label">Full Size</label>
                    <input id="p-full-size" class="form-input" placeholder="Example: 20x30">
                </div>

                <div>
                    <label class="form-label">Pieces / Set</label>
                    <input id="p-pcs-set" type="number" min="1" class="form-input">
                </div>

                <div>
                    <label class="form-label">Piece Size</label>
                    <input id="p-pc-size" class="form-input" readonly>
                </div>

            </div>

            <div class="mt-5 border-t pt-4">
                <label class="form-label">Add multiple products (optional)</label>
                <p class="muted mb-2">One product per line: Code, Type, Full Size (number), Pieces per Set. Example: A01,Board,200,10</p>
                <textarea id="bulk-products-input" class="form-input" rows="3" placeholder="A01,Board,200,10&#10;A02,Tape,100,5"></textarea>
            </div>


            <div class="flex justify-end gap-2 mt-6">

                <button
                    type="button"
                    onclick="closeModal('add-product-modal')"
                    class="btn bg-slate-200">
                    Cancel
                </button>

                <button
                    type="submit"
                    class="btn btn-primary">
                    Save Product
                </button>

            </div>

        </form>

    </div>

</div>


<!-- =========================================================
     EDIT PRODUCTION MODAL
========================================================= -->
<div id="edit-production-modal" class="modal">
    <div class="bg-white rounded-2xl w-full max-w-2xl p-6">
        <div class="flex justify-between items-center mb-5">
            <h2 class="text-xl font-bold">Edit Production</h2>
            <button type="button" onclick="closeModal('edit-production-modal')" class="text-slate-500 text-xl">×</button>
        </div>
        <form id="edit-production-form">
            <input id="edit-production-id" type="hidden">
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mb-5">
                <div><label class="form-label">Production Date</label><input id="edit-prod-date" type="date" class="form-input" required></div>
                <div><label class="form-label">Production Code</label><input id="edit-prod-code" class="form-input" required></div>
            </div>
            <div class="mb-5"><label class="form-label">Products / Sets</label><div id="edit-prod-items" class="space-y-2"></div></div>
            <div class="grid grid-cols-2 md:grid-cols-5 gap-3">
                <div><label class="form-label">Sticker</label><input id="edit-cost-sticker" type="number" min="0" step="0.01" class="form-input"></div>
                <div><label class="form-label">Board</label><input id="edit-cost-board" type="number" min="0" step="0.01" class="form-input"></div>
                <div><label class="form-label">Poly</label><input id="edit-cost-poly" type="number" min="0" step="0.01" class="form-input"></div>
                <div><label class="form-label">Tape</label><input id="edit-cost-tape" type="number" min="0" step="0.01" class="form-input"></div>
                <div><label class="form-label">Transport</label><input id="edit-cost-transport" type="number" min="0" step="0.01" class="form-input"></div>
                <div><label class="form-label">Fixed</label><input id="edit-cost-fixed" type="number" min="0" step="0.01" class="form-input"></div>
                <div><label class="form-label">Ads</label><input id="edit-cost-ads" type="number" min="0" step="0.01" class="form-input"></div>
                <div><label class="form-label">Cutting</label><input id="edit-cost-cutting" type="number" min="0" step="0.01" class="form-input"></div>
                <div><label class="form-label">Packing</label><input id="edit-cost-packing" type="number" min="0" step="0.01" class="form-input"></div>
            </div>
            <div class="flex justify-end gap-2 mt-6">
                <button type="button" onclick="closeModal('edit-production-modal')" class="btn bg-slate-200">Cancel</button>
                <button type="submit" class="btn btn-primary">Save Changes</button>
            </div>
        </form>
    </div>
</div>


<!-- =========================================================
     EDIT PRODUCT HOUSE MODAL
========================================================= -->
<div id="edit-product-house-modal" class="modal">
    <div class="bg-white rounded-2xl w-full max-w-md p-6">
        <div class="flex justify-between items-center mb-5">
            <h2 class="text-xl font-bold">Edit Product House</h2>
            <button type="button" onclick="closeModal('edit-product-house-modal')" class="text-slate-500 text-xl">×</button>
        </div>
        <form id="edit-product-house-form">
            <input id="edit-house-id" type="hidden">
            <div class="space-y-4">
                <div><label class="form-label">Product Code</label><input id="edit-house-code" class="form-input" readonly></div>
                <div><label class="form-label">Type</label><input id="edit-house-type" class="form-input" readonly></div>
                <div><label class="form-label">Sets</label><input id="edit-house-sets" type="number" min="0" class="form-input" required></div>
                <div><label class="form-label">Pieces</label><input id="edit-house-pcs" type="number" min="0" class="form-input" required></div>
                <div><label class="form-label">Cost / Set</label><input id="edit-house-cost" type="number" min="0" step="0.01" class="form-input" required></div>
            </div>
            <div class="flex justify-end gap-2 mt-6">
                <button type="button" onclick="closeModal('edit-product-house-modal')" class="btn bg-slate-200">Cancel</button>
                <button type="submit" class="btn btn-primary">Save Changes</button>
            </div>
        </form>
    </div>
</div>


<!-- =========================================================
     SALES RETURN MODAL
========================================================= -->
<div id="sale-return-modal" class="modal">
    <div class="bg-white rounded-2xl w-full max-w-2xl p-6">
        <div class="flex justify-between items-center mb-5">
            <div><h2 class="text-xl font-bold">Return Sale</h2><p id="return-sale-title" class="muted"></p></div>
            <button type="button" onclick="closeModal('sale-return-modal')" class="text-slate-500 text-xl">×</button>
        </div>
        <form id="sale-return-form" onsubmit="return false;">
            <input id="return-sale-id" type="hidden">
            <p class="text-sm text-slate-600 mb-4">Choose exactly how many sets to return for each product.</p>
            <div id="sale-return-items" class="space-y-3"></div>
            <div class="flex justify-end gap-2 mt-6">
                <button type="button" onclick="closeModal('sale-return-modal')" class="btn bg-slate-200">Cancel</button>
                <button type="submit" class="btn btn-danger">Confirm Return</button>
            </div>
        </form>
    </div>
</div>


<!-- =========================================================
     DESTROY STOCK MODAL
========================================================= -->

<div id="destroy-modal" class="modal">

    <div class="bg-white rounded-2xl w-full max-w-md p-6">

        <div class="flex justify-between items-center mb-5">

            <h2 class="text-xl font-bold">
                Remove Stock
            </h2>

            <button
                onclick="closeModal('destroy-modal')"
                class="text-slate-500 text-xl">
                ×
            </button>

        </div>


        <form id="destroy-form">

            <div class="space-y-4">

                <div>
                    <label class="form-label">
                        Product Code
                    </label>

                    <input
                        id="destroy-print-code"
                        class="form-input"
                        readonly>
                </div>

                <div>
                    <label class="form-label">
                        Sets
                    </label>

                    <input
                        id="destroy-sets"
                        type="number"
                        min="1"
                        class="form-input"
                        required>
                </div>

                <div>
                    <label class="form-label">
                        Reason
                    </label>

                    <textarea
                        id="destroy-reason"
                        class="form-input"
                        rows="3"
                        placeholder="Reason for removing stock"></textarea>
                </div>

            </div>


            <div class="flex justify-end gap-2 mt-6">

                <button
                    type="button"
                    onclick="closeModal('destroy-modal')"
                    class="btn bg-slate-200">
                    Cancel
                </button>

                <button
                    type="submit"
                    class="btn btn-danger">
                    Remove Stock
                </button>

            </div>

        </form>

    </div>

</div>


<!-- =========================================================
     ADD TRANSACTION MODAL
========================================================= -->

<div id="add-transaction-modal" class="modal">

    <div class="bg-white rounded-2xl w-full max-w-lg p-6">

        <div class="flex justify-between items-center mb-5">

            <h2 class="text-xl font-bold">
                Add Transaction
            </h2>

            <button
                onclick="closeModal('add-transaction-modal')"
                class="text-xl text-slate-500">
                ×
            </button>

        </div>


        <form id="ledger-form">

            <div class="space-y-4">

                <div>
                    <label class="form-label">Date</label>
                    <input id="trans-date" type="date" class="form-input" required>
                </div>

                <div>
                    <label class="form-label">Type</label>

                    <select id="trans-type" class="form-input" required>
                        <option value="income">Income</option>
                        <option value="expense">Expense</option>
                    </select>

                </div>

                <div>
                    <label class="form-label">Title</label>
                    <input id="trans-title" class="form-input" required>
                </div>

                <div>
                    <label class="form-label">Amount</label>
                    <input id="trans-amount" type="number" min="0" step="0.01" class="form-input" required>
                </div>

                <div>
                    <label class="form-label">Note</label>
                    <textarea id="trans-note" class="form-input" rows="3"></textarea>
                </div>

            </div>


            <div class="flex justify-end gap-2 mt-6">

                <button
                    type="button"
                    onclick="closeModal('add-transaction-modal')"
                    class="btn bg-slate-200">
                    Cancel
                </button>

                <button
                    type="submit"
                    class="btn btn-primary">
                    Save Transaction
                </button>

            </div>

        </form>

    </div>

</div>


<!-- =========================================================
     MANUAL ROLE AMOUNT MODAL
========================================================= -->
<div id="add-role-amount-modal" class="modal">
    <div class="bg-white rounded-2xl w-full max-w-lg p-6">
        <div class="flex justify-between items-center mb-5">
            <div>
                <h2 class="text-xl font-bold">Add Amount</h2>
                <p class="muted">Add income manually for Admin, Seller, Manager, or Investor.</p>
            </div>
            <button type="button" onclick="closeModal('add-role-amount-modal')" class="text-xl text-slate-500">×</button>
        </div>
        <form id="role-amount-form">
            <div class="space-y-4">
                <div>
                    <label class="form-label">Date</label>
                    <input id="amount-date" type="date" class="form-input" required>
                </div>
                <div>
                    <label class="form-label">Role</label>
                    <select id="amount-role" class="form-input" onchange="handleAmountRoleChange()" required>
                        <option value="">Select Role</option>
                        <option value="admin">Admin</option>
                        <option value="seller">Seller</option>
                        <option value="manager">Manager</option>
                        <option value="investor">Investor</option>
                    </select>
                </div>
                <div id="amount-recipient-wrap" style="display:none">
                    <label class="form-label">Seller / Manager Name</label>
                    <input id="amount-recipient" type="text" class="form-input" placeholder="Enter name">
                </div>
                <div>
                    <label class="form-label">Amount (৳)</label>
                    <input id="amount-value" type="number" min="0.01" step="0.01" class="form-input" required>
                </div>
                <div>
                    <label class="form-label">Note (optional)</label>
                    <textarea id="amount-note" class="form-input" rows="2" placeholder="Reason or reference"></textarea>
                </div>
            </div>
            <div class="flex justify-end gap-2 mt-6">
                <button type="button" onclick="closeModal('add-role-amount-modal')" class="btn bg-slate-200">Cancel</button>
                <button type="submit" class="btn btn-primary">Add Amount</button>
            </div>
        </form>
    </div>
</div>


<!-- =========================================================
     WITHDRAWAL MODAL
========================================================= -->

<div id="add-withdrawal-modal" class="modal">

    <div class="bg-white rounded-2xl w-full max-w-lg p-6">

        <div class="flex justify-between items-center mb-5">

            <h2 class="text-xl font-bold">
                Add Withdrawal
            </h2>

            <button
                onclick="closeModal('add-withdrawal-modal')"
                class="text-xl text-slate-500">
                ×
            </button>

        </div>


        <form id="withdrawal-form">

            <div class="space-y-4">

                <div>
                    <label class="form-label">
                        Date
                    </label>

                    <input
                        id="with-date"
                        type="date"
                        class="form-input"
                        required>
                </div>


                <div>
                    <label class="form-label">
                        Role
                    </label>

                    <select
                        id="with-role"
                        class="form-input"
                        onchange="handleWithdrawRoleChange()"
                        required>

                        <option value="">Select Role</option>
                        <option value="admin">Admin</option>
                        <option value="investor">Investor</option>
                        <option value="manager">Manager</option>
                        <option value="seller">Seller</option>

                    </select>

                </div>


                <div id="with-seller-select-wrap" style="display:none">
                    <label class="form-label">Seller</label>
                    <select id="with-seller-id" class="form-input"><option value="">Select seller</option></select>
                </div>

                <div
                    id="with-recipient-container" style="display:none">

                    <label class="form-label">
                        Seller / Recipient
                    </label>

                    <input
                        id="with-seller-name"
                        class="form-input"
                        placeholder="Recipient name">

                </div>


                <div>
                    <label class="form-label">
                        Amount
                    </label>

                    <input
                        id="with-amount"
                        type="number"
                        min="0"
                        step="0.01"
                        class="form-input"
                        required>
                </div>


                <div>
                    <label class="form-label">
                        Note
                    </label>

                    <textarea
                        id="with-note"
                        class="form-input"
                        rows="3">
                    </textarea>

                </div>

            </div>


            <div class="flex justify-end gap-2 mt-6">

                <button
                    type="button"
                    onclick="closeModal('add-withdrawal-modal')"
                    class="btn bg-slate-200">
                    Cancel
                </button>

                <button
                    type="submit"
                    class="btn btn-green">
                    Save Withdrawal
                </button>

            </div>

        </form>

    </div>

</div>


<!-- =========================================================
     SELLER MODAL
========================================================= -->
<div id="seller-modal" class="modal">
    <div class="bg-white rounded-2xl w-full max-w-lg p-6">
        <div class="flex justify-between items-center mb-5"><h2 id="seller-modal-title" class="text-xl font-bold">Add Seller</h2><button type="button" onclick="closeModal('seller-modal')" class="text-xl text-slate-500">×</button></div>
        <form id="seller-form">
            <input type="hidden" id="seller-edit-id">
            <div class="space-y-4">
                <div><label class="form-label" for="seller-code">Seller ID</label><input id="seller-code" class="form-input" placeholder="e.g. S-001" required></div>
                <div><label class="form-label" for="seller-name">Seller Name</label><input id="seller-name" class="form-input" required></div>
                <div><label class="form-label" for="seller-balance">Current Balance (৳)</label><input id="seller-balance" type="number" min="0" step="0.01" value="0" class="form-input" required><p class="muted mt-1">Editing this field sets the seller's current balance directly.</p></div>
            </div>
            <div class="flex justify-end gap-2 mt-6"><button type="button" onclick="closeModal('seller-modal')" class="btn bg-slate-200">Cancel</button><button type="submit" class="btn btn-primary">Save Seller</button></div>
        </form>
    </div>
</div>

<!-- =========================================================
     ADD STORE MODAL
========================================================= -->

<div id="add-store-modal" class="modal">

    <div class="bg-white rounded-2xl w-full max-w-lg p-6">

        <div class="flex justify-between items-center mb-5">

            <h2 id="store-modal-title" class="text-xl font-bold">Add Store</h2>

            <button
                onclick="closeModal('add-store-modal')"
                class="text-xl text-slate-500">
                ×
            </button>

        </div>


        <form id="store-form">
            <input type="hidden" id="st-edit-id">
            <div class="space-y-4">

                <div>
                    <label class="form-label">
                        Store Name
                    </label>

                    <input
                        id="st-name"
                        class="form-input"
                        required>
                </div>


                <div>
                    <label class="form-label">
                        Owner
                    </label>

                    <input
                        id="st-owner"
                        class="form-input">
                </div>


                <div>
                    <label class="form-label">
                        Area
                    </label>

                    <input
                        id="st-area"
                        class="form-input">
                </div>


                <div>
                    <label class="form-label">
                        Phone
                    </label>

                    <input
                        id="st-phone"
                        class="form-input">
                </div>


                <div>
                    <label class="form-label">
                        WhatsApp
                    </label>

                    <input
                        id="st-whatsapp"
                        class="form-input">
                </div>


                <div>
                    <label class="form-label">
                        Location
                    </label>

                    <input
                        id="st-location"
                        class="form-input">
                </div>

            </div>


            <div class="flex justify-end gap-2 mt-6">

                <button
                    type="button"
                    onclick="closeModal('add-store-modal')"
                    class="btn bg-slate-200">
                    Cancel
                </button>

                <button
                    type="submit"
                    class="btn btn-primary">
                    Save Store
                </button>

            </div>

        </form>

    </div>

</div>


<!-- =========================================================
     SUPABASE
========================================================= -->


<script src="https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2"></script>
<script src="https://cdn.jsdelivr.net/npm/chart.js@4.4.4/dist/chart.umd.min.js"></script>
<script src="app.js"></script>

</body>
</html>
