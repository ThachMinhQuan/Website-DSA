// E27. Quầy hàng: n vị trí dọc phố, mở quầy ở vị trí i được lợi a[i] ≥ 0; mở không quá K quầy,
// không hai quầy kề nhau. Tìm tổng lợi lớn nhất.
// QHĐ thẳng theo số quầy là O(n·K). Gọi f(k) = lợi lớn nhất khi mở đúng k quầy: f lõm (độ dốc giảm dần).
// Aliens: bỏ ràng buộc số quầy, thay bằng "phí" λ mỗi quầy. Với λ cố định, QHĐ O(n) cho
// g(λ) = max (tổng − λ·số quầy) và c(λ) = số quầy ít nhất đạt max. λ càng lớn mở càng ít quầy.
// Chặt nhị phân λ nhỏ nhất có c(λ) ≤ K; đáp án = g(λ) + λ·K. Tổng O(n log A).
#include <bits/stdc++.h>
using namespace std;

int n, K;
vector<long long> a;

// QHĐ có phí: trả về (g, c) với c là số quầy ít nhất trong các cách đạt g
pair<long long, int> solve(long long lambda) {
    // f0: tiền tố với vị trí cuối không mở, f1: vị trí cuối có mở
    pair<long long, int> f0 = {0, 0}, f1 = {LLONG_MIN / 4, 0};
    auto better = [](pair<long long, int> x, pair<long long, int> y) {
        if (x.first != y.first) return x.first > y.first ? x : y;
        return x.second < y.second ? x : y;    // hoà thì lấy ít quầy hơn
    };
    for (int i = 0; i < n; i++) {
        pair<long long, int> open = {f0.first + a[i] - lambda, f0.second + 1};   // @qhd
        f0 = better(f0, f1);
        f1 = open;
    }
    return better(f0, f1);
}

int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    // @file-io-begin
    if (fopen("QUAYHANG.INP", "r")) {
        freopen("QUAYHANG.INP", "r", stdin);
        freopen("QUAYHANG.OUT", "w", stdout);
    }
    // @file-io-end
    cin >> n >> K;
    a.resize(n);
    for (auto& x : a) cin >> x;
    long long lo = 0, hi = *max_element(a.begin(), a.end()) + 1;   // với λ = hi không mở quầy nào
    while (lo < hi) {
        long long mid = (lo + hi) / 2;
        if (solve(mid).second <= K) hi = mid;      // @chat
        else lo = mid + 1;
    }
    auto [g, c] = solve(lo);
    cout << g + lo * K << '\n';                    // @in
    return 0;
}
