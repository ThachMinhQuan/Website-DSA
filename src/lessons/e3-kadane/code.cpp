// E3. Kadane: đoạn con liên tiếp (khác rỗng) có tổng lớn nhất, in tổng và vị trí l r
#include <bits/stdc++.h>
using namespace std;

int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    // @file-io-begin
    if (fopen("KADANE.INP", "r")) {
        freopen("KADANE.INP", "r", stdin);
        freopen("KADANE.OUT", "w", stdout);
    }
    // @file-io-end
    int n;
    cin >> n;
    vector<long long> a(n);
    for (auto& x : a) cin >> x;

    // cur = tổng lớn nhất của đoạn KẾT THÚC tại i; best = tổng lớn nhất đã gặp
    long long cur = 0, best = a[0];
    int start = 0, bestL = 0, bestR = 0;
    for (int i = 0; i < n; i++) {
        if (cur < 0) {  // đoạn cũ làm giảm tổng: bỏ, bắt đầu lại từ i
            cur = 0;
            start = i;                                               // @bat-dau-lai
        }
        cur += a[i];                                                 // @noi-tiep
        if (cur > best) {
            best = cur;
            bestL = start, bestR = i;                                // @cap-nhat
        }
    }
    cout << best << '\n' << bestL + 1 << ' ' << bestR + 1 << '\n';   // @in-kq
    return 0;
}
