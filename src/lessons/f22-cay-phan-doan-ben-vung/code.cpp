// F22. Sổ điểm nhiều phiên bản: cây phân đoạn bền vững (persistent).
// Sửa một ô chỉ đổi các nút trên đường gốc → lá (~log n nút). Thay vì sửa tại chỗ, ta SAO các nút đó
// thành nút mới; mọi nút khác dùng chung với phiên bản cũ. Mỗi phiên bản chỉ là một gốc.
#include <bits/stdc++.h>
using namespace std;

int n;
vector<int> L, R;        // con trái, con phải của từng nút
vector<long long> S;     // tổng đoạn của nút; tới 10^5 · 10^9 nên cần long long

int build(int lo, int hi, const vector<long long>& a) {
    int u = (int)S.size();
    L.push_back(0);
    R.push_back(0);
    S.push_back(a[lo]);
    if (lo == hi) return u;
    int mid = (lo + hi) / 2;
    int l = build(lo, mid, a);
    int r = build(mid + 1, hi, a);
    L[u] = l;
    R[u] = r;
    S[u] = S[l] + S[r];                                // @xay
    return u;
}

// tổng a[1..r] trong phiên bản có gốc u: một đường đi từ gốc xuống
long long prefix(int u, int r) {
    if (r <= 0) return 0;
    long long s = 0;
    int lo = 1, hi = n;
    while (true) {
        if (r >= hi) return s + S[u];                  // @tron
        int mid = (lo + hi) / 2;
        if (r <= mid) {
            u = L[u];
            hi = mid;
        } else {
            s += S[L[u]];                              // @cong-trai
            u = R[u];
            lo = mid + 1;
        }
    }
}

int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    // @file-io-begin
    if (fopen("SODIEM.INP", "r")) {
        freopen("SODIEM.INP", "r", stdin);
        freopen("SODIEM.OUT", "w", stdout);
    }
    // @file-io-end
    int q;
    cin >> n >> q;
    vector<long long> a(n + 1);
    for (int i = 1; i <= n; i++) cin >> a[i];
    vector<int> root = {build(1, n, a)};               // phiên bản 0
    vector<int> path, dir;
    while (q--) {
        int t, v, p1;
        long long p2;
        cin >> t >> v >> p1 >> p2;
        if (t == 2) {
            int l = p1, r = (int)p2;
            cout << prefix(root[v], r) - prefix(root[v], l - 1) << '\n';   // @hoi
            continue;
        }
        // 1 v i x: phiên bản mới = phiên bản v nhưng a[i] = x
        int i = p1, u = root[v], lo = 1, hi = n;
        path.clear();
        dir.clear();
        while (lo < hi) {
            int mid = (lo + hi) / 2;
            path.push_back(u);
            dir.push_back(i > mid);
            u = i > mid ? R[u] : L[u];                 // @cu
            if (i > mid) lo = mid + 1;
            else hi = mid;
        }
        path.push_back(u);
        long long delta = p2 - S[u];                   // @lech
        int base = (int)S.size();
        for (int k = 0; k < (int)path.size(); k++) {
            int old = path[k], w = (int)S.size();
            L.push_back(L[old]);
            R.push_back(R[old]);
            S.push_back(S[old] + delta);               // @sao
            if (k > 0) (dir[k - 1] ? R[w - 1] : L[w - 1]) = w;   // @noi
        }
        root.push_back(base);                          // @ban-moi
    }
    return 0;
}
