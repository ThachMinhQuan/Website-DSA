// F13. Quỹ lớp: cộng vào một ô và hỏi tổng đoạn, bằng cây Fenwick (BIT).
// bit[i] giữ tổng của đoạn (i - lowbit(i), i], với lowbit(i) = i & -i là bit 1 thấp nhất của i.
// Cộng: đi lên i += lowbit(i). Tổng tiền tố: đi xuống i -= lowbit(i). Cả hai O(log n).
#include <bits/stdc++.h>
using namespace std;

int n;
vector<long long> bit;  // tổng có thể tới (n + q)·10^9 ≈ 2·10^14: cần long long

void add(int i, long long x) {
    for (; i <= n; i += i & -i)
        bit[i] += x;                          // @cong
}

long long prefix(int i) {
    long long s = 0;
    for (; i > 0; i -= i & -i)
        s += bit[i];                          // @tong
    return s;
}

int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    // @file-io-begin
    if (fopen("QUYLOP.INP", "r")) {
        freopen("QUYLOP.INP", "r", stdin);
        freopen("QUYLOP.OUT", "w", stdout);
    }
    // @file-io-end
    int q;
    cin >> n >> q;
    bit.assign(n + 1, 0);
    for (int i = 1; i <= n; i++) cin >> bit[i];
    // dựng O(n): mỗi ô đẩy tổng của mình lên ô cha i + lowbit(i)
    for (int i = 1; i <= n; i++) {
        int p = i + (i & -i);
        if (p <= n) bit[p] += bit[i];         // @dung
    }
    while (q--) {
        int t;
        long long u, v;
        cin >> t >> u >> v;
        if (t == 1) add(u, v);
        else cout << prefix(v) - prefix(u - 1) << '\n';  // @hoi
    }
    return 0;
}
