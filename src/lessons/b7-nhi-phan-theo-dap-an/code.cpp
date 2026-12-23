// B7. Tìm kiếm nhị phân theo đáp án: độ dài L lớn nhất để cắt được ít nhất m khúc
#include <bits/stdc++.h>
using namespace std;

// Số khúc dài đúng L cắt được (phần thừa bỏ đi)
long long countPieces(const vector<long long>& a, long long L) {
    long long cnt = 0;  // tới 10^5 · 10^9 = 10^14 khi L = 1: cần long long
    for (long long x : a) cnt += x / L;                // @dem-khuc
    return cnt;
}

int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    // @file-io-begin
    if (fopen("CATGO.INP", "r")) {
        freopen("CATGO.INP", "r", stdin);
        freopen("CATGO.OUT", "w", stdout);
    }
    // @file-io-end
    int n;
    long long m;
    cin >> n >> m;
    vector<long long> a(n);
    for (long long& x : a) cin >> x;
    // countPieces giảm dần theo L: các L đạt yêu cầu là một đoạn đầu 1..ans
    long long lo = 1, hi = *max_element(a.begin(), a.end()), ans = 0;
    while (lo <= hi) {                                 // @vong
        long long mid = lo + (hi - lo) / 2;            // @giua
        if (countPieces(a, mid) >= m) {                // @kiem-tra
            ans = mid;                                 // @dat
            lo = mid + 1;
        } else {
            hi = mid - 1;                              // @khong-dat
        }
    }
    cout << ans << '\n';                               // @in-kq
    return 0;
}
