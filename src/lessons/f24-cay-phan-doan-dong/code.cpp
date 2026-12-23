// F24. Cảm biến trên tuyến cáp: cây phân đoạn cấp phát động trên miền [1, 10^9].
// Cây đầy đủ cần 2·10^9 nút, không thể dựng. Ta chỉ tạo nút khi có điểm rơi vào đoạn của nó:
// mỗi lần cộng điểm tạo tối đa ~30 nút, nút chưa có coi như tổng 0.
#include <bits/stdc++.h>
using namespace std;

const int MAXC = 1000000000;
vector<array<int, 2>> ch = {{0, 0}, {0, 0}};   // nút 0: "không có"; nút 1: gốc quản [1, MAXC]
vector<long long> S = {0, 0};                  // tổng đoạn; tới 10^5 · 10^9 nên cần long long

int newNode() {
    ch.push_back({0, 0});
    S.push_back(0);
    return (int)S.size() - 1;
}

// cộng x vào vị trí p: mọi nút trên đường gốc → lá đều chứa p
void add(int p, long long x) {
    int u = 1, lo = 1, hi = MAXC;
    while (true) {
        S[u] += x;                                     // @cong
        if (lo == hi) return;
        int mid = lo + (hi - lo) / 2;
        int d = p > mid;
        if (!ch[u][d]) {
            int w = newNode();                         // @tao
            ch[u][d] = w;
        }
        u = ch[u][d];                                  // @xuong
        if (d) lo = mid + 1;
        else hi = mid;
    }
}

// tổng các vị trí 1..r: một đường đi từ gốc
long long prefix(int r) {
    if (r <= 0) return 0;
    long long s = 0;
    int u = 1, lo = 1, hi = MAXC;
    while (u) {
        if (r >= hi) return s + S[u];                  // @tron
        int mid = lo + (hi - lo) / 2;
        if (r <= mid) {
            u = ch[u][0];
            hi = mid;
        } else {
            s += S[ch[u][0]];                          // @cong-trai
            u = ch[u][1];
            lo = mid + 1;
        }
    }
    return s;                                          // @het
}

int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    // @file-io-begin
    if (fopen("CAMBIEN.INP", "r")) {
        freopen("CAMBIEN.INP", "r", stdin);
        freopen("CAMBIEN.OUT", "w", stdout);
    }
    // @file-io-end
    int q;
    cin >> q;
    while (q--) {
        int t, a, b;
        cin >> t >> a >> b;
        if (t == 1) add(a, b);
        else cout << prefix(b) - prefix(a - 1) << '\n';   // @hoi
    }
    return 0;
}
