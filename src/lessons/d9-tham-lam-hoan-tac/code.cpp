// D9. Tham lam có hoàn tác: mua bán cổ phiếu, mỗi ngày mua 1, bán 1 hoặc không làm gì
#include <bits/stdc++.h>
using namespace std;

int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    // @file-io-begin
    if (fopen("COPHIEU.INP", "r")) {
        freopen("COPHIEU.INP", "r", stdin);
        freopen("COPHIEU.OUT", "w", stdout);
    }
    // @file-io-end
    int n;
    cin >> n;
    priority_queue<long long, vector<long long>, greater<long long>> pq;  // các giá "có thể mua"
    long long profit = 0;  // tới 10^5 · 10^9: cần long long
    for (int i = 0; i < n; i++) {
        long long p;
        cin >> p;
        if (!pq.empty() && pq.top() < p) {
            profit += p - pq.top();  // bán hôm nay, mua ở giá rẻ nhất còn lại
            pq.pop();                                          // @ban
            // vé hoàn tác: nếu sau này giá cao hơn, "bán hôm nay" sẽ được dời sang ngày đó
            pq.push(p);                                        // @hoan-tac
        }
        // hôm nay cũng có thể là ngày mua cho một lần bán sau này
        pq.push(p);                                            // @mua
    }
    cout << profit << '\n';                                    // @in-kq
    return 0;
}
