// D1. Chọn nhiều hoạt động nhất: sắp theo giờ kết thúc, lấy hoạt động nào không chồng lên hoạt động đã chọn
#include <bits/stdc++.h>
using namespace std;

int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    // @file-io-begin
    if (fopen("HOATDONG.INP", "r")) {
        freopen("HOATDONG.INP", "r", stdin);
        freopen("HOATDONG.OUT", "w", stdout);
    }
    // @file-io-end
    int n;
    cin >> n;
    vector<pair<long long, long long>> act(n);  // {kết thúc, bắt đầu} để sort theo kết thúc
    for (auto& [e, s] : act) cin >> s >> e;
    sort(act.begin(), act.end());                          // @sap-xep
    int cnt = 0;
    long long lastEnd = LLONG_MIN;  // giờ kết thúc của hoạt động chọn gần nhất
    for (auto& [e, s] : act) {
        if (s < lastEnd) continue;  // bắt đầu trước khi hoạt động vừa chọn kết thúc: bỏ   // @bo
        cnt++;
        lastEnd = e;                                       // @chon
    }
    cout << cnt << '\n';                                   // @in-kq
    return 0;
}
