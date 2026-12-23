// B15. Chia căn: gán một phần tử và hỏi tổng đoạn, mỗi thao tác O(√n)
#include <bits/stdc++.h>
using namespace std;

int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    // @file-io-begin
    if (fopen("CHIACAN.INP", "r")) {
        freopen("CHIACAN.INP", "r", stdin);
        freopen("CHIACAN.OUT", "w", stdout);
    }
    // @file-io-end
    int n, q;
    cin >> n >> q;
    vector<long long> a(n);
    for (auto &x : a) cin >> x;
    int B = max(1, (int)sqrt(n));  // kích thước khối
    // blk[b] = tổng các a[i] với i / B = b; tổng tới 10^5 · 10^9 nên dùng long long
    vector<long long> blk((n + B - 1) / B, 0);
    for (int i = 0; i < n; i++) blk[i / B] += a[i];        // @dung
    while (q--) {
        int type;
        cin >> type;
        if (type == 1) {
            int i;
            long long v;
            cin >> i >> v;
            i--;
            blk[i / B] += v - a[i];                        // @gan
            a[i] = v;
        } else {
            int l, r;
            cin >> l >> r;
            l--, r--;
            long long s = 0;
            int bl = l / B, br = r / B;
            if (bl == br) {
                for (int i = l; i <= r; i++) s += a[i];   // @cung-khoi
            } else {
                for (int i = l; i < (bl + 1) * B; i++) s += a[i];  // @le-trai
                for (int b = bl + 1; b < br; b++) s += blk[b];     // @khoi
                for (int i = br * B; i <= r; i++) s += a[i];       // @le-phai
            }
            cout << s << '\n';                             // @in-kq
        }
    }
    return 0;
}
