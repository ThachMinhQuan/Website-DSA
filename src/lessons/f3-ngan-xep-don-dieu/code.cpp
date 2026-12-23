// F3. Hình chữ nhật lớn nhất trong biểu đồ cột. Ngăn xếp giữ chỉ số các cột có chiều cao tăng dần.
// Khi cột i thấp hơn đỉnh, cột đỉnh không thể kéo sang phải nữa: lấy ra và tính hình chữ nhật cao bằng nó,
// trải từ sau cột bên dưới nó trong ngăn xếp tới trước cột i. Cột giả cao 0 ở cuối để lấy hết ra. O(n).
#include <bits/stdc++.h>
using namespace std;

int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    // @file-io-begin
    if (fopen("BIEUDO.INP", "r")) {
        freopen("BIEUDO.INP", "r", stdin);
        freopen("BIEUDO.OUT", "w", stdout);
    }
    // @file-io-end
    int n;
    cin >> n;
    vector<long long> h(n + 1, 0);  // h[n] = 0 là cột giả; long long: diện tích tới 5*10^5 * 10^9
    for (int i = 0; i < n; i++) cin >> h[i];
    vector<int> st;
    long long best = 0;
    for (int i = 0; i <= n; i++) {
        while (!st.empty() && h[st.back()] >= h[i]) {
            int top = st.back();
            st.pop_back();
            // cột top kéo được từ sau st.back() tới i - 1
            long long width = st.empty() ? i : i - st.back() - 1;
            best = max(best, h[top] * width);                     // @lay
        }
        st.push_back(i);                                          // @day
    }
    cout << best << '\n';                                         // @in-kq
    return 0;
}
