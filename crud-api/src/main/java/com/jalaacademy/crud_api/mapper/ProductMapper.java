package com.jalaacademy.crud_api.mapper;

import org.mapstruct.Mapper;
import org.mapstruct.MappingTarget;
import org.mapstruct.ReportingPolicy;

import com.jalaacademy.crud_api.dto.ProductRequestDTO;
import com.jalaacademy.crud_api.dto.ProductResponseDTO;
import com.jalaacademy.crud_api.entity.Product;

@Mapper(componentModel = "spring", unmappedTargetPolicy = ReportingPolicy.IGNORE)
public interface ProductMapper {
    Product toEntity(ProductRequestDTO requestDTO);
    ProductResponseDTO toResponseDTO(Product product);

    // For update operations, it maps fields from DTO to an existing entity
    void updateProductFromDto(ProductRequestDTO requestDTO, @MappingTarget Product product);
}