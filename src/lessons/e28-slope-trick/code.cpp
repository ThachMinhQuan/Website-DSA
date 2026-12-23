// E28. Đuổi mục tiêu: camera trên đường ray theo dõi một mục tiêu; phút thứ i mục tiêu ở a[i], camera ở b[i],
// tốn |b[i] − a[i]|. Mỗi phút camera dời tối đa d (|b[i] − b[i−1]| ≤ d), vị trí đầu tuỳ chọn. Cực tiểu tổng chi phí.
// f_i(x) = chi phí nhỏ nhất khi b[i] = x: hàm lồi, tuyến tính từng khúc, độ dốc nguyên.
// Slope trick: chỉ lưu các điểm gãy. Heap trái L (max) giữ điểm gãy phần đi xuống, heap phải R (min) phần đi lên,
// ans = giá trị nhỏ nhất. Dời tối đa d: phần trái lùi d, phần phải tiến d (cộng lười addL, addR).
// Cộng |x − a|: so a với đỉnh hai heap. Mỗi bước O(log n), tổng O(n log n).
#include <bits/stdc++.h>
using namespace std;

int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    // @file-io-begin
    if (fopen("DUOI.INP", "r")) {
        freopen("DUOI.INP", "r", stdin);
        freopen("DUOI.OUT", "w", stdout);
    }
    // @file-io-end
    int n;
    long long d;
    cin >> n >> d;
    priority_queue<long long> L;                                   // điểm gãy bên trái (lưu giá trị − addL)
    priority_queue<long long, vector<long long>, greater<long long>> R;   // bên phải (lưu giá trị − addR)
    long long addL = 0, addR = 0, ans = 0;                         // ans tới 2·10^14: cần long long
    for (int i = 0; i < n; i++) {
        long long a;
        cin >> a;
        if (i > 0) {
            addL -= d;                                             // @dich
            addR += d;
        }
        long long lt = L.empty() ? LLONG_MIN : L.top() + addL;
        long long rt = R.empty() ? LLONG_MAX : R.top() + addR;
        if (a < lt) {
            ans += lt - a;                                         // @trai
            L.pop();
            R.push(lt - addR);
            L.push(a - addL);
            L.push(a - addL);
        } else if (a > rt) {
            ans += a - rt;                                         // @phai
            R.pop();
            L.push(rt - addL);
            R.push(a - addR);
            R.push(a - addR);
        } else {
            L.push(a - addL);                                      // @giua
            R.push(a - addR);
        }
    }
    cout << ans << '\n';                                           // @in
    return 0;
}
