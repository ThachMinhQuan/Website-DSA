// D5. Lập lịch có hạn chót: xét việc theo hạn tăng dần, heap nhỏ nhất giữ tiền thưởng các việc đang chọn
#include <bits/stdc++.h>
using namespace std;

int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    // @file-io-begin
    if (fopen("HANCHOT.INP", "r")) {
        freopen("HANCHOT.INP", "r", stdin);
        freopen("HANCHOT.OUT", "w", stdout);
    }
    // @file-io-end
    int n;
    cin >> n;
    vector<pair<long long, long long>> jobs(n);  // (hạn chót, tiền thưởng)
    for (auto& [d, p] : jobs) cin >> d >> p;
    sort(jobs.begin(), jobs.end());                            // @sap-xep

    // heap nhỏ nhất: đỉnh là việc thưởng ít nhất trong các việc đang chọn
    priority_queue<long long, vector<long long>, greater<long long>> chosen;
    for (auto& [d, p] : jobs) {
        chosen.push(p);                                        // @chon
        // d việc đầu tiên làm được trước hạn d; thừa thì bỏ việc thưởng ít nhất
        if ((long long)chosen.size() > d) chosen.pop();        // @bo-kem
    }
    long long total = 0;  // tổng có thể tới 2·10^5 · 10^9: cần long long
    while (!chosen.empty()) {
        total += chosen.top();
        chosen.pop();
    }
    cout << total << '\n';                                     // @in-kq
    return 0;
}
