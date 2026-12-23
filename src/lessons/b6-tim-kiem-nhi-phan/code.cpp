// B6. Tìm kiếm tuần tự, tìm kiếm nhị phân: cận dưới, cận trên
#include <bits/stdc++.h>
using namespace std;

// Tìm kiếm tuần tự: vị trí đầu tiên có a[i] >= x, O(n) mỗi lần.
int linearSearch(const vector<int>& a, int x) {
    int n = a.size();
    for (int i = 0; i < n; i++) {                // @tt-duyet
        if (a[i] >= x) return i;                 // @tt-so-sanh
    }
    return n;                                    // @tt-khong-thay
}

// Cận dưới: vị trí đầu tiên có a[i] >= x; trả về n nếu không có.
// Bất biến: a[0..lo-1] < x và a[hi..n-1] >= x.
int lowerBound(const vector<int>& a, int x) {
    int lo = 0, hi = a.size();                   // @khoi-tao
    while (lo < hi) {                            // @vong-lap
        int mid = lo + (hi - lo) / 2;            // @giua
        if (a[mid] < x)                          // @so-sanh
            lo = mid + 1;                        // @lo-tang
        else
            hi = mid;                            // @hi-giam
    }
    return lo;                                   // @tra-ve
}

// Cận trên: vị trí đầu tiên có a[i] > x.
// Bất biến: a[0..lo-1] <= x và a[hi..n-1] > x.
int upperBound(const vector<int>& a, int x) {
    int lo = 0, hi = a.size();                   // @ub-khoi-tao
    while (lo < hi) {                            // @ub-vong-lap
        int mid = lo + (hi - lo) / 2;            // @ub-giua
        if (a[mid] <= x)                         // @ub-so-sanh
            lo = mid + 1;                        // @ub-lo-tang
        else
            hi = mid;                            // @ub-hi-giam
    }
    return lo;                                   // @ub-tra-ve
}

int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    // @file-io-begin
    if (fopen("TIMKIEM.INP", "r")) {
        freopen("TIMKIEM.INP", "r", stdin);
        freopen("TIMKIEM.OUT", "w", stdout);
    }
    // @file-io-end
    int n, q;
    cin >> n >> q;
    vector<int> a(n);                            // |a[i]| <= 10^9 vừa kiểu int
    for (int& v : a) cin >> v;
    while (q--) {
        int x;
        cin >> x;
        int pos = lowerBound(a, x);              // @main-lb
        int cnt = upperBound(a, x) - pos;        // @main-dem
        cout << pos + 1 << ' ' << cnt << '\n';   // đề đánh số từ 1
    }
    return 0;
}
