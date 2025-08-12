package com.jalaacademy.crud_api.service;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

import com.jalaacademy.crud_api.dto.ProductRequestDTO;
import com.jalaacademy.crud_api.dto.ProductResponseDTO;

import java.util.List;

public interface ProductService {
    ProductResponseDTO createProduct(ProductRequestDTO productDTO);
    ProductResponseDTO getProductById(Long id);
    List<ProductResponseDTO> getAllProducts(); // For simple non-paginated list (optional, but good to have)
    Page<ProductResponseDTO> getAllProductsPaginated(Pageable pageable); // For general pagination
    ProductResponseDTO updateProduct(Long id, ProductRequestDTO productDTO);
    void deleteProduct(Long id);
    Page<ProductResponseDTO> searchProducts(String name, Pageable pageable); // For search with pagination
}