// D7. Johnson hai máy: việc a <= b làm trước (a tăng dần), việc a > b làm sau (b giảm dần)
#include <bits/stdc++.h>
using namespace std;

int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    // @file-io-begin
    if (fopen("HAIMAY.INP", "r")) {
        freopen("HAIMAY.INP", "r", stdin);
        freopen("HAIMAY.OUT", "w", stdout);
    }
    // @file-io-end
    int n;
    cin >> n;
    vector<pair<long long, long long>> early, late;  // (a, b): thời gian trên máy 1, máy 2
    for (int i = 0; i < n; i++) {
        long long a, b;
        cin >> a >> b;
        if (a <= b) early.push_back({a, b});
        else late.push_back({a, b});                           // @chia-nhom
    }
    sort(early.begin(), early.end());  // a tăng dần
    sort(late.begin(), late.end(), [](auto& x, auto& y) { return x.second > y.second; });  // b giảm dần
    vector<pair<long long, long long>> order = early;
    order.insert(order.end(), late.begin(), late.end());       // @sap-xep

    long long t1 = 0, t2 = 0;  // lúc máy 1, máy 2 rảnh; tổng tới 4·10^14 nên dùng long long
    for (auto& [a, b] : order) {
        t1 += a;                                               // @may-1
        // máy 2 chờ cả việc này xong ở máy 1 lẫn việc trước xong ở máy 2
        t2 = max(t2, t1) + b;                                  // @may-2
    }
    cout << t2 << '\n';                                        // @in-kq
    return 0;
}
