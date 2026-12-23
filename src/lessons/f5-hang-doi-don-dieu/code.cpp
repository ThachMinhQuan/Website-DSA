// F5. Min và max của mọi cửa sổ độ dài k. Mỗi deque giữ chỉ số các ứng viên còn có thể là min (max):
// cuối deque bỏ phần tử vô ích (cũ hơn mà không tốt hơn phần tử mới), đầu deque bỏ phần tử hết hạn
// (đã ra khỏi cửa sổ). Đầu deque luôn là đáp án. Mỗi chỉ số vào/ra một lần: O(n).
#include <bits/stdc++.h>
using namespace std;

int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    // @file-io-begin
    if (fopen("CUASO.INP", "r")) {
        freopen("CUASO.INP", "r", stdin);
        freopen("CUASO.OUT", "w", stdout);
    }
    // @file-io-end
    int n, k;
    cin >> n >> k;
    vector<long long> a(n);
    for (auto &x : a) cin >> x;
    deque<int> mn, mx;  // mn: a tăng dần từ đầu; mx: a giảm dần từ đầu
    vector<long long> lo, hi;
    for (int i = 0; i < n; i++) {
        while (!mn.empty() && a[mn.back()] >= a[i]) mn.pop_back();                 // @bo-min
        mn.push_back(i);
        while (!mx.empty() && a[mx.back()] <= a[i]) mx.pop_back();                 // @bo-max
        mx.push_back(i);
        // cửa sổ hiện tại là [i-k+1, i]: chỉ số <= i-k đã hết hạn
        if (mn.front() <= i - k) mn.pop_front();                                   // @het-han
        if (mx.front() <= i - k) mx.pop_front();
        if (i >= k - 1) lo.push_back(a[mn.front()]), hi.push_back(a[mx.front()]);  // @ghi
    }
    for (size_t t = 0; t < lo.size(); t++) cout << lo[t] << (t + 1 < lo.size() ? ' ' : '\n');  // @in-kq
    for (size_t t = 0; t < hi.size(); t++) cout << hi[t] << (t + 1 < hi.size() ? ' ' : '\n');
    return 0;
}
