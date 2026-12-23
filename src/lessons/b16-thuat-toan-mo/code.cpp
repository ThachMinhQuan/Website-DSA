// B16. Thuật toán Mo: đếm số giá trị khác nhau trong đoạn, trả lời offline mọi truy vấn
#include <bits/stdc++.h>
using namespace std;

int cnt[1000001];  // cnt[x] = số lần x xuất hiện trong cửa sổ hiện tại
int distinctNow = 0;

void add(int x) { if (cnt[x]++ == 0) distinctNow++; }
void removeOne(int x) { if (--cnt[x] == 0) distinctNow--; }

int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    // @file-io-begin
    if (fopen("MO.INP", "r")) {
        freopen("MO.INP", "r", stdin);
        freopen("MO.OUT", "w", stdout);
    }
    // @file-io-end
    int n, q;
    cin >> n >> q;
    vector<int> a(n);
    for (auto &x : a) cin >> x;
    vector<int> L(q), R(q), order(q);
    for (int i = 0; i < q; i++) {
        cin >> L[i] >> R[i];
        L[i]--, R[i]--;
        order[i] = i;
    }
    int B = max(1, (int)(n / sqrt(q)));  // cỡ khối theo đầu trái
    // sắp theo (khối của l, r); khối lẻ cho r giảm dần để r không phải chạy ngược về đầu
    sort(order.begin(), order.end(), [&](int x, int y) {
        int bx = L[x] / B, by = L[y] / B;
        if (bx != by) return bx < by;
        return (bx & 1) ? R[x] > R[y] : R[x] < R[y];
    });                                                    // @sap-xep
    vector<int> ans(q);
    int curL = 0, curR = -1;  // cửa sổ rỗng
    for (int id : order) {
        int l = L[id], r = R[id];
        while (curR < r) add(a[++curR]);                   // @mo-phai
        while (curL > l) add(a[--curL]);                   // @mo-trai
        while (curR > r) removeOne(a[curR--]);             // @co-phai
        while (curL < l) removeOne(a[curL++]);             // @co-trai
        ans[id] = distinctNow;                             // @ghi
    }
    for (int i = 0; i < q; i++) cout << ans[i] << '\n';    // @in-kq
    return 0;
}
