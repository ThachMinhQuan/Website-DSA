// F10. Kho hàng: map<khối lượng, số thùng> vừa đếm tần suất (như multiset) vừa giữ khoá luôn sắp tăng,
// nên lower_bound tìm được "khối lượng nhỏ nhất >= x" trong O(log n). Mọi thao tác O(log n).
#include <bits/stdc++.h>
using namespace std;

int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    // @file-io-begin
    if (fopen("KHOHANG.INP", "r")) {
        freopen("KHOHANG.INP", "r", stdin);
        freopen("KHOHANG.OUT", "w", stdout);
    }
    // @file-io-end
    int q;
    cin >> q;
    map<long long, int> cnt;  // khối lượng -> số thùng; chỉ giữ khối lượng còn ít nhất 1 thùng
    long long total = 0;      // tổng số thùng
    while (q--) {
        int t;
        long long x;
        cin >> t >> x;
        if (t == 1) {
            cnt[x]++;                                        // @them
            total++;
        } else if (t == 2) {
            auto it = cnt.find(x);                           // @tim
            if (it == cnt.end()) continue;  // không có thùng nào nặng x
            it->second--;                                    // @bot
            total--;
            // hết thùng thì xoá hẳn khoá, để lower_bound không trả về khối lượng đã hết
            if (it->second == 0) cnt.erase(it);              // @xoa
        } else if (t == 3) {
            auto it = cnt.lower_bound(x);                    // @can-duoi
            cout << (it == cnt.end() ? -1 : it->first) << '\n';
        } else {
            auto it = cnt.find(x);                           // @dem
            cout << (it == cnt.end() ? 0 : it->second) << '\n';
        }
    }
    cout << cnt.size() << ' ' << total << '\n';              // @in-kq
    return 0;
}
