// F18. Điểm thi: đếm số thí sinh có điểm <= k trong các số báo danh từ l đến r. Mảng không đổi.
// Cây trộn (merge sort tree): mỗi nút giữ dãy đã sắp các giá trị trong đoạn nó quản lý (như một bước
// của sắp xếp trộn). Câu hỏi tách [l, r] thành O(log n) nút, mỗi nút tìm nhị phân: O(log^2 n).
// Cây dựng từ dưới lên: lá của phần tử i là size + i - 1, nút k có con 2k và 2k + 1.
#include <bits/stdc++.h>
using namespace std;

int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    // @file-io-begin
    if (fopen("DIEMTHI.INP", "r")) {
        freopen("DIEMTHI.INP", "r", stdin);
        freopen("DIEMTHI.OUT", "w", stdout);
    }
    // @file-io-end
    int n, q;
    cin >> n >> q;
    int size = 1;
    while (size < n) size <<= 1;
    vector<vector<int>> t(2 * size);
    for (int i = 0; i < n; i++) {
        int x;
        cin >> x;
        t[size + i] = {x};
    }
    // trộn hai dãy con đã sắp thành dãy của cha: tổng cộng O(n log n)
    for (int k = size - 1; k >= 1; k--) {
        t[k].resize(t[2 * k].size() + t[2 * k + 1].size());
        merge(t[2 * k].begin(), t[2 * k].end(), t[2 * k + 1].begin(), t[2 * k + 1].end(), t[k].begin());  // @dung
    }
    // số phần tử <= k trong một dãy đã sắp
    auto countLE = [](const vector<int> &v, int k) { return int(upper_bound(v.begin(), v.end(), k) - v.begin()); };
    while (q--) {
        int l, r, k;
        cin >> l >> r >> k;
        int cnt = 0;
        for (int a = size + l - 1, b = size + r; a < b; a >>= 1, b >>= 1) {
            if (a & 1) cnt += countLE(t[a++], k);                 // @lay-trai
            if (b & 1) cnt += countLE(t[--b], k);                 // @lay-phai
        }
        cout << cnt << '\n';                                      // @hoi
    }
    return 0;
}
