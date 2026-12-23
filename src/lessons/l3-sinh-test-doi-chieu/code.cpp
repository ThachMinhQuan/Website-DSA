// L3. Tìm lỗi: một bạn nộp lời giải "nhanh" cho bài tổng đoạn con lớn nhất (đoạn khác rỗng) nhưng khởi tạo best = 0.
// Ta viết "trâu" O(n²) chắc chắn đúng, rồi sinh R bộ test bằng bộ sinh số giả ngẫu nhiên cố định
// x = (1103515245·x + 12345) mod 2^31, so hai kết quả và in bộ test đầu tiên làm hai bên khác nhau.
// Mỗi lượt O(n²) với n ≤ 30: tổng O(R·n²). 1103515245·x < 2,4·10^18 vừa long long.
#include <bits/stdc++.h>
using namespace std;

long long x;                                             // trạng thái bộ sinh

long long nextRand(long long lo, long long hi) {        // số nguyên trong [lo, hi]
    x = (1103515245LL * x + 12345) % 2147483648LL;
    return lo + x % (hi - lo + 1);
}

long long trau(const vector<long long> &a) {             // xét mọi đoạn [i, j]
    long long best = LLONG_MIN;
    for (size_t i = 0; i < a.size(); i++) {
        long long s = 0;
        for (size_t j = i; j < a.size(); j++) {
            s += a[j];
            best = max(best, s);
        }
    }
    return best;
}

long long nhanh(const vector<long long> &a) {            // lời giải của bạn: có lỗi
    long long best = 0, cur = 0;
    for (long long v : a) {
        cur = max(cur + v, 0LL);
        best = max(best, cur);
    }
    return best;
}

int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    // @file-io-begin
    if (fopen("TIMLOI.INP", "r")) {
        freopen("TIMLOI.INP", "r", stdin);
        freopen("TIMLOI.OUT", "w", stdout);
    }
    // @file-io-end
    long long R, nmax, lo, hi;
    cin >> x >> R >> nmax >> lo >> hi;
    for (long long t = 1; t <= R; t++) {
        int n = nextRand(1, nmax);                       // @sinh
        vector<long long> a(n);
        for (auto &v : a) v = nextRand(lo, hi);
        long long A = trau(a);                           // @trau
        long long B = nhanh(a);                          // @nhanh
        if (A != B) {                                    // @so-sanh
            cout << t << '\n' << n << '\n';
            for (int i = 0; i < n; i++) cout << a[i] << (i + 1 < n ? ' ' : '\n');
            cout << A << ' ' << B << '\n';               // @in
            return 0;
        }
    }
    cout << "KHONG\n";
    return 0;
}
