// B12. Nén tọa độ: đoạn [l, r] trên trục tới 10^9 → chỉ số 0..k-1, rồi dùng mảng hiệu trên chỉ số
#include <bits/stdc++.h>
using namespace std;

int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    // @file-io-begin
    if (fopen("NENTOADO.INP", "r")) {
        freopen("NENTOADO.INP", "r", stdin);
        freopen("NENTOADO.OUT", "w", stdout);
    }
    // @file-io-end
    int n;
    cin >> n;
    vector<long long> L(n), R(n), vals;
    for (int i = 0; i < n; i++) {
        cin >> L[i] >> R[i];
        vals.push_back(L[i]);                              // @gom
        vals.push_back(R[i] + 1);  // đoạn [l, r] phủ nửa khoảng [l, r + 1)
    }
    sort(vals.begin(), vals.end());                        // @sap-xep
    vals.erase(unique(vals.begin(), vals.end()), vals.end());  // @khu-trung
    int k = vals.size();
    vector<int> D(k + 1, 0);
    for (int i = 0; i < n; i++) {
        int x = lower_bound(vals.begin(), vals.end(), L[i]) - vals.begin();  // @tra-chi-so
        int y = lower_bound(vals.begin(), vals.end(), R[i] + 1) - vals.begin();
        D[x]++;                                            // @danh-dau
        D[y]--;
    }
    // trên nửa khoảng [vals[t], vals[t + 1]) số đoạn phủ không đổi, bằng cur
    int cur = 0, best = 0;
    long long covered = 0;  // tổng số điểm tới 10^9 + 1
    for (int t = 0; t + 1 < k; t++) {
        cur += D[t];                                       // @cong-don
        best = max(best, cur);
        if (cur > 0) covered += vals[t + 1] - vals[t];
    }
    cout << best << '\n' << covered << '\n';               // @in-kq
    return 0;
}
